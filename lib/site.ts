/**
 * Site-wide constants for metadata, the sitemap and structured data.
 * Studio details are fictional (docs/revamp/COPY.md 5.4): check them before a sold version uses them.
 */

// Absolute base for canonical and Open Graph URLs: an explicit site URL, else the Vercel production domain, else local dev.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteName = "Teasel";
export const legalName = "Teasel Studio";
export const defaultTitle = "Teasel · Solid wood furniture, made slowly";
export const defaultDescription =
  "Teasel is a small workshop making solid wood furniture to order in white oak, ash and walnut. Joined by hand, finished in hardwax oil, made to be kept.";
export const ogImage = {
  url: "/images/brand/og.jpg",
  width: 1200,
  height: 630,
  alt: "A white oak table in low evening light, with the teasel wordmark on the floor",
};

export const studio = {
  email: "hello@teasel-studio.com",
  street: "The Old Creamery, 12 Tanner's Row",
  locality: "Linton Falls",
  region: "Ontario",
  regionCode: "ON",
  country: "CA",
  hours: "Visits by appointment, Thursday to Saturday, 10 am to 4 pm.",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
