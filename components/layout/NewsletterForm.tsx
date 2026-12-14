"use client";

import { useEffect, useRef, useState } from "react";
import { AlertIcon, CheckIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";

type Status =
  | { kind: "idle" }
  | { kind: "sending"; slow: boolean }
  | { kind: "error"; message: string; offline?: boolean }
  | { kind: "done"; message: string };

// Deliberately loose: the server holds the same rule. Anything with text, an @ and a dotted domain passes.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SLOW_AFTER_MS = 3000;

const COPY = {
  label: "Email address",
  placeholder: "Enter your email",
  idle: "Send me the letter",
  sending: "Adding you",
  empty: "Enter your email address.",
  invalid: "Enter a valid email address, like name@example.com.",
  network: "That did not go through. Check your connection and try again.",
  offline: "You are offline. Your address is still here, so send it when you reconnect.",
  slow: "Still sending. The connection is slow, but it is going through.",
} as const;

/**
 * Footer sign-up, set on the walnut band as in the source: an underline field and a filled clay button. Visible label, validation on blur, and every state from
 * DESIGN.md 9.11 and COPY.md 2.3: idle, sending, slow (3 s), error, offline, network failure, success.
 * Nothing the visitor typed is cleared except after a successful sign-up.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const slowTimer = useRef<number | null>(null);

  useEffect(() => {
    const onOnline = () => setStatus((current) => (current.kind === "error" && current.offline ? { kind: "idle" } : current));
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("online", onOnline);
      if (slowTimer.current) window.clearTimeout(slowTimer.current);
    };
  }, []);

  function problem(value: string): string | null {
    if (!value) return COPY.empty;
    if (!EMAIL_PATTERN.test(value)) return COPY.invalid;
    return null;
  }

  function onBlur() {
    const message = problem(email.trim());
    if (message && status.kind !== "sending") setStatus({ kind: "error", message });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;
    const value = email.trim();
    const message = problem(value);
    if (message) return setStatus({ kind: "error", message });
    if (!navigator.onLine) return setStatus({ kind: "error", message: COPY.offline, offline: true });

    setStatus({ kind: "sending", slow: false });
    slowTimer.current = window.setTimeout(
      () => setStatus((current) => (current.kind === "sending" ? { kind: "sending", slow: true } : current)),
      SLOW_AFTER_MS,
    );
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !data.ok) return setStatus({ kind: "error", message: data.message || COPY.network });
      setEmail("");
      setStatus({ kind: "done", message: data.message });
    } catch {
      setStatus({ kind: "error", message: COPY.network });
    } finally {
      if (slowTimer.current) window.clearTimeout(slowTimer.current);
    }
  }

  const sending = status.kind === "sending";
  const hasError = status.kind === "error";
  const message =
    status.kind === "error" || status.kind === "done"
      ? status.message
      : status.kind === "sending" && status.slow
        ? COPY.slow
        : "";

  return (
    <form className="mt-10 flex flex-col gap-5" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <label htmlFor="newsletter-email" className="mb-1 block text-[12px] text-cream-muted">
        {COPY.label}
      </label>
      <input
        id="newsletter-email"
        type="email"
        inputMode="email"
        name="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder={COPY.placeholder}
        value={email}
        readOnly={sending}
        onChange={(event) => {
          setEmail(event.target.value);
          if (status.kind === "error" || status.kind === "done") setStatus({ kind: "idle" });
        }}
        onBlur={onBlur}
        aria-invalid={hasError}
        aria-describedby="newsletter-message"
        className={`h-11 w-full border-b bg-transparent px-3 text-[14px] text-surface outline-none transition-colors duration-(--motion-chip-duration) ease-quiet placeholder:text-cream-muted focus-visible:border-cream ${
          hasError ? "border-error-on-dark" : "border-cream-muted"
        }`}
      />
      <p
        id="newsletter-message"
        role="status"
        aria-live="polite"
        className={`type-small flex min-h-5 items-start gap-2 ${hasError ? "text-error-on-dark" : "text-cream-muted"}`}
      >
        {message && (
          <>
            {hasError ? (
              <AlertIcon size={16} className="mt-0.5 shrink-0" />
            ) : status.kind === "done" ? (
              <CheckIcon size={16} className="mt-0.5 shrink-0" />
            ) : null}
            <span>{message}</span>
          </>
        )}
      </p>
      <Button type="submit" variant="primary" className="w-full" loading={sending} loadingLabel={COPY.sending}>
        {COPY.idle}
      </Button>
    </form>
  );
}
