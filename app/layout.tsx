import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Fraunces, Hanken_Grotesk } from "next/font/google";
import { ConnectionStatus } from "@/components/layout/ConnectionStatus";
import { Intro } from "@/components/motion/Intro";
import { defaultDescription, defaultTitle, ogImage, siteName, siteUrl } from "@/lib/site";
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
  preload: false,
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s · ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  // favicon.ico and apple-icon.png come from the file conventions in app/. The walnut tile with the linen t
  // reads on light and dark tab strips (BRAND.md section 3); the oatmeal set stays in public/brand/favicon.
  icons: {
    icon: [
      { url: "/icons/icon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_CA",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#EAE3D7",
  colorScheme: "light",
};

/**
 * Runs before first paint. On the home page, once per session, it switches on the header logo reveal
 * (CSS in globals.css, BRAND.md section 4). Without JavaScript, or under reduced motion, nothing is set
 * and the wordmark is simply present.
 */
const logoRevealScript = `(function(){try{if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("teasel-logo")){sessionStorage.setItem("teasel-logo","1");document.documentElement.setAttribute("data-logo-reveal","run")}}catch(e){}})();`;

/**
 * Runs before first paint. Once per session, and never under reduced motion, it puts class "intro" on html,
 * which shows the intro overlay (components/motion/Intro.tsx). Repeat visits and reloads set nothing.
 */
const introScript = `(function(){try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("teasel-intro")){sessionStorage.setItem("teasel-intro","1");document.documentElement.classList.add("intro")}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${frauncesItalic.variable} ${hanken.variable} ${fragmentMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: logoRevealScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <noscript>
          <style>{`.blur-text-char,.reveal{opacity:1!important;animation:none!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <Intro />
        <ConnectionStatus />
      </body>
    </html>
  );
}
