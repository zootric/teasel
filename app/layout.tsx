import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

/*
 * Teasel type: Fraunces for display (soft optical-size axis, variable), Hanken Grotesk for text,
 * Fragment Mono for prices and specs. All three are OFL, self-hosted by next/font, display swap.
 * next/font adds a size-adjusted local fallback face for each, so the swap does not move the layout.
 * The italic is its own instance so the statement face is not preloaded on pages that never use it.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  axes: ["SOFT", "opsz"],
  style: "normal",
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});
const frauncesItalic = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  axes: ["SOFT", "opsz"],
  style: "italic",
  variable: "--font-fraunces-italic",
  display: "swap",
  preload: false,
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  variable: "--font-hanken",
  display: "swap",
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});
const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-fragment-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

const description =
  "Arlow designs calm, made-to-order furniture and objects in solid oak, ash and walnut. Built by hand, finished in natural oils, made to last.";

// Absolute base for Open Graph URLs: an explicit site URL, else the Vercel production domain, else local dev.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arlow | Quiet, Handmade Solid Wood Furniture",
    template: "%s | Arlow",
  },
  description,
  applicationName: "Teasel",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Arlow | Quiet, Handmade Solid Wood Furniture",
    description,
    images: ["/images/brand/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#EAE3D7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${frauncesItalic.variable} ${hanken.variable} ${fragmentMono.variable}`}>
      <body>
        <noscript>
          <style>{`.blur-text-char,.reveal{opacity:1!important;animation:none!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
