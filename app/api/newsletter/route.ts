import { NextResponse } from "next/server";
import { contactEmail } from "@/data/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

// Best-effort limiter for a public endpoint: five tries a minute per address. It is per instance, so it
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

function reply(ok: boolean, message: string, status = 200) {
  return NextResponse.json({ ok, message }, { status });
}

/**
 * Newsletter sign-up endpoint. When NEWSLETTER_WEBHOOK_URL is configured the address is forwarded
 * there (any service that accepts a JSON POST). Without it nothing is stored, and the response says
 * so rather than claiming a subscription. All strings: docs/revamp/COPY.md section 2.3.
 */
export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (limited(forwarded || "unknown")) {
    return reply(false, "That was a few too many tries. Wait a minute and try again.", 429);
  }

  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return reply(false, "That did not send properly. Reload the page and try again.", 400);
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    return reply(false, "That address is too long. Use one under 254 characters.", 422);
  }
  if (!EMAIL_PATTERN.test(email)) {
    return reply(false, "Enter a valid email address, like name@example.com.", 422);
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return reply(true, `Thanks. The list is not open yet, so email ${contactEmail} and we will add you by hand.`);
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "teasel-newsletter" }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
  } catch {
    return reply(false, "We could not add you just now. Try again in a few minutes.", 502);
  }

  return reply(true, "You are on the list. The next letter comes when a new piece leaves the bench.");
}
