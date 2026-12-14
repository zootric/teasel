// Capture the source sections that the Phase 2 direction boards sit beside.
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3001";
const out = "docs/revamp/directions/source";
const b = await chromium.launch();
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: w === 1440 ? 900 : 844 } });
  const shot = async (route, name, full = false) => {
    await p.goto(base + route, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `${out}/${name}@${w}.png`, fullPage: full });
  };
  await shot("/", "home-hero");
  await shot("/shop", "shop", true);
  await shot("/shop/oren-mirror", "product", true);
  await shot("/lookbook", "lookbook", true);
  await p.close();
}
await b.close();
console.log("done");
