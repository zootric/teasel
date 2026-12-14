import { chromium } from "playwright";
const [,, url, outPrefix, w="1440", step="2600"] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +step } });
await p.goto(url, { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
let i = 0; for (let y = 0; y < H; y += +step, i++) { await p.screenshot({ path: `${outPrefix}${i}.jpg`, type: "jpeg", quality: 70, clip: { x: 0, y, width: +w, height: Math.min(+step, H - y) }, fullPage: true }); }
await b.close(); console.log(H, i);
