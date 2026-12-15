#!/usr/bin/env node
// Capture full-page and first-viewport screenshots of a running site, for audits and
// the side-by-side compare folder.
//
// Usage:
//   node scripts/revamp/capture.mjs --base http://localhost:3000 --out docs/revamp/compare/new \
//     [--widths 390,1440] [--routes /,/shop] [--format jpeg|png] [--quality 70] [--states]
//
// Defaults: every route below, widths 375,390,690,768,1440,1920, PNG output.
// --states also captures interaction states (menu, cart, hover, lightbox, filter, form error).
// Needs Chromium for Playwright: run `npx playwright install chromium` once on a new machine.

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), all[i + 1] && !all[i + 1].startsWith("--") ? all[i + 1] : true]);
    return acc;
  }, []),
);

const base = args.base ?? "http://localhost:3000";
const out = args.out ?? "docs/revamp/compare/capture";
const format = args.format === "jpeg" ? "jpeg" : "png";
const quality = format === "jpeg" ? Number(args.quality ?? 70) : undefined;
const widths = String(args.widths ?? "375,390,690,768,1440,1920").split(",").map(Number);
const routes = String(
  args.routes ??
    [
      "/",
      "/shop",
      "/shop/fallow-table",
      "/about",
      "/lookbook",
      "/blog",
      "/blog/joints-you-can-see",
      "/contact",
      "/does-not-exist",
    ].join(","),
).split(",");

const heightFor = (w) => (w >= 1200 ? 900 : w >= 810 ? 1024 : w >= 600 ? 829 : 844);
const nameFor = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_"));

// Scroll the page so scroll-triggered reveals and lazy images run before a full-page shot.
async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight / 2));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 900));
  });
}

async function shot(page, file, fullPage) {
  await page.screenshot({ path: file, fullPage, type: format, quality });
}

async function captureStates(browser, width) {
  const ext = format === "jpeg" ? "jpg" : "png";
  const ctx = await browser.newContext({ viewport: { width, height: heightFor(width) } });
  const page = await ctx.newPage();
  const file = (n) => path.join(out, `state_${n}@${width}.${ext}`);
  try {
    await page.goto(base + "/shop", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    if (width >= 810) {
      const card = page.locator("main a[href^='/shop/'], main a[href^='./shop/']").first();
      await card.hover();
      await page.waitForTimeout(800);
      await shot(page, file("card-hover"), false);
      await page.locator("header a").filter({ hasText: /^Shop$/ }).first().hover().catch(() => {});
      await page.waitForTimeout(700);
      await page.screenshot({ path: file("nav-hover"), clip: { x: 0, y: 0, width: Math.min(width, 600), height: 70 }, type: format, quality });
    } else {
      const menu = page.getByRole("button", { name: /menu/i }).first();
      if (await menu.count()) {
        await menu.click();
        await page.waitForTimeout(500);
        await shot(page, file("menu-open"), false);
        await menu.click().catch(() => {});
        await page.waitForTimeout(300);
      }
      const cart = page.getByRole("button", { name: /^(cart|enquire)$/i }).first();
      if (await cart.count()) {
        await cart.click();
        await page.waitForTimeout(500);
        await shot(page, file("cart-open"), false);
      }
    }
    await page.goto(base + "/lookbook", { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    const chip = page.getByRole("button", { name: /^(Dining|The table)$/ });
    if (await chip.count()) {
      await chip.click();
      await page.waitForTimeout(800);
      await shot(page, file("lookbook-filter"), false);
      await page.getByRole("button", { name: /^All/ }).first().click();
      await page.waitForTimeout(600);
    }
    const tile = page.locator("main ul li button").first();
    if (await tile.count()) {
      await tile.click();
      await page.waitForTimeout(800);
      await shot(page, file("lightbox"), false);
      await page.keyboard.press("Escape");
    }
    await page.goto(base + "/contact", { waitUntil: "networkidle" });
    const email = page.locator("footer input[type=email]").first();
    if (await email.count()) {
      await email.fill("not-an-email");
      await page.locator("footer button[type=submit]").first().click();
      await page.waitForTimeout(600);
      await email.scrollIntoViewIfNeeded();
      await shot(page, file("newsletter-error"), false);
    }
  } finally {
    await ctx.close();
  }
}

const browser = await chromium.launch();
fs.mkdirSync(out, { recursive: true });
const ext = format === "jpeg" ? "jpg" : "png";
for (const width of widths) {
  for (const route of routes) {
    const ctx = await browser.newContext({ viewport: { width, height: heightFor(width) } });
    const page = await ctx.newPage();
    try {
      await page.goto(base + route, { waitUntil: "networkidle", timeout: 60000 });
    } catch (e) {
      console.warn("navigation warning", route, e.message);
    }
    await page.waitForTimeout(1200);
    await shot(page, path.join(out, `${nameFor(route)}@${width}.viewport.${ext}`), false);
    await settle(page);
    await shot(page, path.join(out, `${nameFor(route)}@${width}.full.${ext}`), true);
    console.log("captured", route, width);
    await ctx.close();
  }
  if (args.states) await captureStates(browser, width);
}
await browser.close();
