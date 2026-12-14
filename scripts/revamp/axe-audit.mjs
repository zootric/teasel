// Runs axe-core and collects console errors on each route at 390 and 1440.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const base = process.argv[2] ?? "http://localhost:3000";
const routes = ["/", "/shop", "/shop/fallow-table", "/shop/linnet-rail", "/blog", "/blog/joints-you-can-see", "/lookbook", "/about", "/contact", "/nope"];
const axe = readFileSync(new URL("../../node_modules/axe-core/axe.min.js", import.meta.url), "utf8");
const browser = await chromium.launch();
for (const width of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push(String(e)));
  for (const r of routes) {
    errs.length = 0;
    await page.goto(base + r, { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((s) => setTimeout(s, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(800);
    await page.addScriptTag({ content: axe });
    const res = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "best-practice"] }));
    const ow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    for (const v of res.violations) console.log(`${width} ${r} [${v.impact}] ${v.id}: ${v.nodes.length} | ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " :: " + (n.failureSummary || "").split("\n")[1]).join(" || ")}`);
    if (ow > 0) console.log(`${width} ${r} OVERFLOW ${ow}px`);
    for (const e of errs) console.log(`${width} ${r} CONSOLE ${e.slice(0, 200)}`);
  }
  await page.close();
}
await browser.close();
