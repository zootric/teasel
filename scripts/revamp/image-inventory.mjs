#!/usr/bin/env node
// List every rendered image on every route (source file, rendered size, alt text) as JSON,
// so the image slot list can be checked against the live build.
//
// Usage: node scripts/revamp/image-inventory.mjs --base http://localhost:3000 [--width 1440] > inventory.json

import { chromium } from "playwright";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), all[i + 1]]);
    return acc;
  }, []),
);
const base = args.base ?? "http://localhost:3000";
const width = Number(args.width ?? 1440);

const products = ["oren-mirror", "brant-pedestal", "noma-tray", "lune-side-table", "hald-open-shelf", "mira-console", "vale-bench", "soren-dining-table", "alder-chair"];
const articles = ["on-quiet-forms", "soft-structure", "still-objects", "why-we-make-slowly", "caring-for-solid-wood", "living-with-fewer-things", "making-the-alder-chair", "styling-an-entryway"];
const routes = ["/", "/shop", "/about", "/lookbook", "/blog", "/contact", "/does-not-exist", ...products.map((p) => `/shop/${p}`), ...articles.map((a) => `/blog/${a}`)];

const browser = await chromium.launch();
const result = {};
for (const route of routes) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(base + route, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  result[route] = await page.evaluate(() =>
    [...document.querySelectorAll("img")].map((img) => {
      const raw = img.currentSrc || img.src;
      let src = raw;
      try {
        const u = new URL(raw);
        src = u.searchParams.get("url") ?? u.pathname;
      } catch {}
      const r = img.getBoundingClientRect();
      return { src: decodeURIComponent(src), alt: img.alt, w: Math.round(r.width), h: Math.round(r.height), y: Math.round(r.top + window.scrollY) };
    }),
  );
  await page.close();
}
await browser.close();
process.stdout.write(JSON.stringify(result, null, 2));
