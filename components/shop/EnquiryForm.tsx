"use client";

import { useEffect, useRef, useState } from "react";
import { AlertIcon } from "@/components/icons";
import { EnquiryFields } from "@/components/shop/EnquiryFields";
import { EnquirySuccess } from "@/components/shop/EnquirySuccess";
import {
  FIELD_ORDER,
  buildMailto,
  initialValues,
  optionsFor,
  summaryMessage,
  tidy,
  validate,
  validateField,
  type EnquiryErrors,
  type EnquiryValues,
  type FieldKey,
} from "@/components/shop/enquiry";
import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { contactEmail } from "@/data/site";
import type { Product } from "@/data/types";

type Status =
  | { kind: "idle" }
  | { kind: "sending"; slow: boolean }
  | { kind: "error"; message: string; offline?: boolean }
  | { kind: "sent"; firstName: string; email: string };

type EnquiryFormProps = {
  product: Pick<Product, "slug" | "name" | "price">;
  /** "webhook" posts to /api/enquiry; "mailto" (no webhook configured) opens the visitor's email app. */
  delivery: "webhook" | "mailto";
};

const SLOW_AFTER_MS = 3000;
const SERVER_MESSAGES: Record<number, string> = {
  400: "The form could not be read. Reload the page and try again.",
  429: "That is a lot of enquiries from this device. Wait a minute, then try again.",
  502: "The studio inbox did not answer. Your details are still here, so try again in a minute.",
};
const NETWORK_FAILURE = `We could not send your enquiry just now. Your details are still here. Try again, or email ${contactEmail}.`;
const OFFLINE = "You are offline. Your enquiry is saved in this form, so send it when you reconnect.";

/**
 * The enquiry section in the source's section language: hairline, section title at the left in the heading style,
 * and the form or its success message at the right (stacked on phones and tablets). Target of the page's button.
 */
function Shell({ product, children }: { product: Pick<Product, "name">; children: React.ReactNode }) {
  return (
    <section id="enquire" aria-labelledby="enquire-heading" className="frame page-margin mt-20 scroll-mt-24 tablet:mt-[120px]">
      <hr className="rule" />
      <div className="mt-10 grid grid-cols-1 gap-8 tablet:mt-14 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desktop:gap-5">
        <div>
          <BlurText id="enquire-heading" text="Enquire about this piece" className="type-section text-muted" />
          <p className="type-body mt-5 max-w-[367px] text-muted">
            Tell us where the {product.name} is going and when you would like it. We will write back with a firm price,
            timing and any options.
          </p>
        </div>
        <div className="@container">{children}</div>
      </div>
    </section>
  );
}

/**
 * The product page's purchase path (DESIGN.md 9.12, COPY.md section 3). Visible labels, per field validation
 * on blur with the message beside the field, a summary and focus on the first problem at submit, and every
 * state: submitting, slow (3 s), server and network errors, offline, success. Nothing typed is ever cleared
 * except by a successful send. Without a webhook the same form hands the enquiry to the visitor's email app.
 */
export function EnquiryForm({ product, delivery }: EnquiryFormProps) {
  const options = optionsFor(product.slug);
  const [values, setValues] = useState<EnquiryValues>(() => initialValues(product.slug));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const honeypot = useRef<HTMLInputElement>(null);
  const slowTimer = useRef<number | null>(null);
  const sending = status.kind === "sending";
  const mailto = delivery === "mailto";

  useEffect(() => {
    const onOnline = () =>
      setStatus((current) => (current.kind === "error" && current.offline ? { kind: "idle" } : current));
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("online", onOnline);
      if (slowTimer.current) window.clearTimeout(slowTimer.current);
    };
  }, []);

  function setField(key: FieldKey, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (errors[key]) {
      const message = validateField(key, next, options);
      setErrors((current) => ({ ...current, [key]: message ?? undefined }));
    }
    if (status.kind === "error") setStatus({ kind: "idle" });
  }

  function blur(key: FieldKey) {
    if (sending) return;
    const message = validateField(key, values, options);
    setErrors((current) => ({ ...current, [key]: message ?? undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const clean = tidy(values);
    const found = validate(clean, options);
    const keys = FIELD_ORDER.filter((key) => found[key]);
    setErrors(found);
    if (keys.length > 0) {
      setSummary(summaryMessage(keys.length));
      document.getElementById(`enq-${keys[0]}`)?.focus();
      return;
    }
    setSummary("");
    setValues(clean);

    if (mailto) {
      window.location.assign(buildMailto(product, clean, options, contactEmail));
      return;
    }
    if (!navigator.onLine) return setStatus({ kind: "error", message: OFFLINE, offline: true });

    setStatus({ kind: "sending", slow: false });
    slowTimer.current = window.setTimeout(
      () => setStatus((current) => (current.kind === "sending" ? { kind: "sending", slow: true } : current)),
      SLOW_AFTER_MS,
    );
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, product: product.slug, website: honeypot.current?.value ?? "" }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; errors?: EnquiryErrors } | null;
      if (response.ok && data?.ok) {
        return setStatus({ kind: "sent", firstName: clean.name.split(/\s+/)[0], email: clean.email });
      }
      if (response.status === 422 && data?.errors) {
        const serverErrors = data.errors;
        setErrors(serverErrors);
        setSummary(summaryMessage(Object.keys(serverErrors).length));
        setStatus({ kind: "idle" });
        const first = FIELD_ORDER.find((key) => serverErrors[key]);
        if (first) document.getElementById(`enq-${first}`)?.focus();
        return;
      }
      setStatus({ kind: "error", message: SERVER_MESSAGES[response.status] ?? NETWORK_FAILURE });
    } catch {
      setStatus({ kind: "error", message: NETWORK_FAILURE });
    } finally {
      if (slowTimer.current) window.clearTimeout(slowTimer.current);
    }
  }

  if (status.kind === "sent") {
    return (
      <Shell product={product}>
        <EnquirySuccess product={product} firstName={status.firstName} email={status.email} />
      </Shell>
    );
  }

  return (
    <Shell product={product}>
      <div className="flex items-baseline gap-2 border-y border-border py-3">
        <span className="type-spec">{product.name}</span>
        <span aria-hidden="true" className="ledger-dots flex-1" />
        <span className="type-numeral">{product.price}</span>
      </div>
      <p className="type-small mt-4 text-muted">All fields are required unless marked optional.</p>

      <form onSubmit={onSubmit} noValidate aria-busy={sending} className="mt-5">
        <EnquiryFields
          values={values}
          errors={errors}
          options={options}
          sending={sending}
          onChange={setField}
          onBlur={blur}
        />

        <input
          ref={honeypot}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px opacity-0"
        />

        <div className="mt-4">
          {summary && (
            <p role="alert" className="type-small flex items-start gap-2 text-error">
              <AlertIcon size={16} className="mt-0.5 shrink-0" />
              <span>{summary}</span>
            </p>
          )}
        </div>

        <div className="mt-4 flex">
          <Button type="submit" loading={sending} loadingLabel="Sending">
            {mailto ? "Open in your email app" : "Send enquiry"}
          </Button>
        </div>

        <div role="status" aria-live="polite" className="empty:hidden">
          {status.kind === "sending" && status.slow && (
            <p className="type-small mt-3 text-muted">
              Still sending. The connection is slow, but it is going through.
            </p>
          )}
          {status.kind === "error" && (
            <p className="type-small mt-3 flex items-start gap-2 text-error">
              <AlertIcon size={16} className="mt-0.5 shrink-0" />
              <span>{status.message}</span>
            </p>
          )}
        </div>

        {mailto && (
          <p className="type-small mt-3 text-muted">
            Your email app will open with the enquiry filled in. If nothing happens, write to {contactEmail} and mention
            the {product.name}.
          </p>
        )}
        <p className="type-small mt-3 text-muted">
          Every enquiry is read by one of us. Expect a reply in about three working days.
        </p>
        <p className="type-small mt-1 text-muted">We use your details only to answer this enquiry.</p>
        <p className="type-small mt-3">
          Prefer email? Write to{" "}
          <TextLink href={`mailto:${contactEmail}`} inline>
            {contactEmail}
          </TextLink>
        </p>
      </form>
    </Shell>
  );
}
