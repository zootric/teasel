import { NextResponse } from "next/server";
import {
  FIELD_ORDER,
  optionsFor,
  tidy,
  validate,
  MAX_MESSAGE,
  type EnquiryValues,
} from "@/components/shop/enquiry";
import { getProduct } from "@/data/products";
import { contactEmail } from "@/data/site";

// Best-effort limiter for a public endpoint: five enquiries a minute per address. It is per instance, so it
// slows casual abuse; put a shared limiter (Vercel Firewall or a KV store) in front before heavy traffic.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function limited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [id, times] of hits) if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(id);
  return recent.length > MAX_PER_WINDOW;
}

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status });
}

/** Reads one string field, capped so an oversized body cannot be pushed through to the webhook. */
function text(body: Record<string, unknown>, key: string, max: number): string {
  const value = body[key];
  return typeof value === "string" ? value.slice(0, max) : "";
}

/**
 * Enquiry endpoint for the product page. When ENQUIRY_WEBHOOK_URL is set the enquiry is forwarded there as
 * a JSON POST (any service that accepts one: a form relay, a Zapier hook, a CRM). Without it nothing is
 * stored and the response says the form is not connected, so a visitor is never told a message was sent when
 * it was not (the page itself switches to the email fallback in that case). Strings: COPY.md section 3.
 */
export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (limited(forwarded || "unknown")) {
    return reply({ ok: false, message: "That is a lot of enquiries from this device. Wait a minute, then try again." }, 429);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, message: "The form could not be read. Reload the page and try again." }, 400);
  }

  // A hidden field no person sees: anything in it is a bot. Answer as if it worked, send nothing.
  if (text(body, "website", 200).trim()) return reply({ ok: true });

  const product = getProduct(text(body, "product", 80));
  if (!product) return reply({ ok: false, message: "The form could not be read. Reload the page and try again." }, 400);

  const options = optionsFor(product.slug);
  const values = tidy({
    name: text(body, "name", 200),
    email: text(body, "email", 320),
    phone: text(body, "phone", 60),
    place: text(body, "place", 200),
    quantity: text(body, "quantity", 10),
    finish: text(body, "finish", 40),
    length: text(body, "length", 80),
    message: text(body, "message", MAX_MESSAGE + 200),
  } satisfies EnquiryValues);

  const errors = validate(values, options);
  if (FIELD_ORDER.some((key) => errors[key])) return reply({ ok: false, errors }, 422);

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return reply(
      { ok: false, message: `The enquiry form is not connected yet. Email ${contactEmail} and mention the ${product.name}.` },
      503,
    );
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "teasel-enquiry",
        piece: { slug: product.slug, name: product.name, price: product.price },
        ...values,
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
  } catch {
    return reply({ ok: false, message: "The studio inbox did not answer. Your details are still here, so try again in a minute." }, 502);
  }

  return reply({ ok: true });
}
