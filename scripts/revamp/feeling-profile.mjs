#!/usr/bin/env node
// Measured feeling profile of a running site: band lightness (CIELAB L*), card usage, photo vs graphic,
// first-screen density, headings, accent usage. Output: docs/revamp/audit/feeling-profile.json
// Usage: node scripts/revamp/feeling-profile.mjs --base http://localhost:3001 [--out docs/revamp/audit/feeling-profile.json]
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf("--" + k); return i >= 0 ? argv[i + 1] : d; };
const base = arg("base", "http://localhost:3001");
const outFile = arg("out", "docs/revamp/audit/feeling-profile.json");
const routes = ["/", "/shop", "/shop/oren-mirror", "/about", "/lookbook", "/blog", "/blog/on-quiet-forms", "/contact", "/does-not-exist"];
const sizes = [{ w: 390, h: 844 }, { w: 1440, h: 900 }];
const ACCENT = [168, 159, 148];

const lstar = (r, g, b) => {
  const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const y = 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  return y > 216 / 24389 ? 116 * Math.cbrt(y) - 16 : (24389 / 27) * y;
};

async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight / 2));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 1200));
  });
}

// Runs in the page. Returns raw geometry and style facts.
const collect = (ACCENT) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.clearRect(0,0,1,1); cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const pageW = document.documentElement.clientWidth;
  const pageH = document.documentElement.scrollHeight;
  const abs = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
  const visible = (el) => { const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden") return false; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const clip = (r) => { const x0 = Math.max(0, r.x), x1 = Math.min(pageW, r.x + r.w), y0 = Math.max(0, r.y), y1 = Math.min(pageH, r.y + r.h); return x1 > x0 && y1 > y0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null; };
  const near = (c) => c[3] > 0.5 && Math.abs(c[0] - ACCENT[0]) <= 6 && Math.abs(c[1] - ACCENT[1]) <= 6 && Math.abs(c[2] - ACCENT[2]) <= 6;

  // bands
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  const main = document.querySelector("main");
  let kids = main ? [...main.children] : [];
  const okKid = (k) => visible(k) && k.getBoundingClientRect().height > 20;
  kids = kids.filter(okKid);
  let guard = 0;
  // overlapping children are layers of one band (image + overlay + text), so keep the parent as the band
  const overlaps = (list) => list.some((a, i) => list.some((b, j) => { if (j <= i) return false; const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); const o = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top); return o > 0.5 * Math.min(ra.height, rb.height); }));
  while (kids.length === 1 && kids[0].children.length && guard++ < 4) { const next = [...kids[0].children].filter(okKid); if (!next.length || overlaps(next)) break; kids = next; }
  if (main && overlaps(kids)) kids = [main];
  const bandEls = [];
  if (header && visible(header)) bandEls.push(["header", header]);
  kids.forEach((k, i) => bandEls.push(["section" + (i + 1), k]));
  if (footer && visible(footer)) bandEls.push(["footer", footer]);
  const bodyBg = rgba(getComputedStyle(document.body).backgroundColor);
  const htmlBg = rgba(getComputedStyle(document.documentElement).backgroundColor);
  const bands = bandEls.map(([name, el]) => {
    const r = abs(el); const cs = getComputedStyle(el);
    let bg = rgba(cs.backgroundColor);
    const hasBgImg = cs.backgroundImage !== "none";
    // cover image inside band
    let cover = false;
    el.querySelectorAll("img").forEach((im) => { const a = abs(im); const c = clip(a); if (c && c.w * c.h >= 0.6 * r.w * r.h) cover = true; });
    return { name, tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 80), y: r.y, h: r.h, cssBg: bg, hasBgImg, coverImage: cover, text: (el.innerText || "").trim().slice(0, 40).replace(/\s+/g, " ") };
  });

  // rect collections
  const imgs = [], svgs = [], textRects = [];
  document.querySelectorAll("img").forEach((el) => { if (visible(el)) { const cs = getComputedStyle(el); if (cs.opacity === "0") return; const c = clip(abs(el)); if (c) imgs.push({ ...c, src: (el.currentSrc || el.src || "").replace(location.origin, "").slice(0, 120), alt: el.alt }); } });
  document.querySelectorAll("*").forEach((el) => { const cs = getComputedStyle(el); if (cs.backgroundImage.startsWith("url(") && visible(el)) { const c = clip(abs(el)); if (c) imgs.push({ ...c, src: "bg:" + cs.backgroundImage.slice(0, 80), alt: "" }); } });
  document.querySelectorAll("svg").forEach((el) => { if (visible(el) && !el.closest("button") ) { const c = clip(abs(el)); if (c) svgs.push(c); } });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; const census = {};
  while ((n = walker.nextNode())) {
    const t = n.textContent.trim(); if (!t) continue; const p = n.parentElement; if (!p || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(p.tagName) || !visible(p)) continue;
    const cs = getComputedStyle(p); if (cs.opacity === "0") continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    [...rg.getClientRects()].forEach((q) => { if (q.width > 1 && q.height > 1) { const c = clip({ x: q.left + scrollX, y: q.top + scrollY, w: q.width, h: q.height }); if (c) textRects.push(c); } });
    const key = [cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), cs.fontWeight, Math.round(parseFloat(cs.fontSize))].join("|");
    census[key] = (census[key] || 0) + t.length;
  }

  // cards: containers with radius or label surface that hold an image, plus label chips
  const cardSet = new Map();
  document.querySelectorAll("img").forEach((im) => {
    if (!visible(im)) return;
    let el = im, found = null;
    for (let i = 0; i < 5 && el && el !== document.body; i++, el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopLeftRadius) > 0 && cs.overflow !== "visible") { found = el; break; }
    }
    const holder = found || im.parentElement;
    const cs = getComputedStyle(holder);
    const c = clip(abs(holder)); if (!c) return;
    cardSet.set(holder, { ...c, radius: cs.borderTopLeftRadius, shadow: cs.boxShadow !== "none", border: cs.borderTopWidth !== "0px" && cs.borderTopStyle !== "none", hasRadius: !!found, label: !!holder.querySelector("[class*=bg-surface], h2, h3, h4"), tag: holder.tagName.toLowerCase() });
  });
  const cards = [...cardSet.values()].filter((c) => c.hasRadius && c.w < pageW - 4);

  // radii and shadows across all elements
  const radii = {}; let shadowEls = 0; const shadowSamples = [];
  document.querySelectorAll("body *").forEach((el) => { if (!visible(el)) return; const cs = getComputedStyle(el); const r = cs.borderTopLeftRadius; if (r && r !== "0px") radii[r] = (radii[r] || 0) + 1; if (cs.boxShadow !== "none") { shadowEls++; if (shadowSamples.length < 3) shadowSamples.push(cs.boxShadow.slice(0, 80)); } });

  // headings
  const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(visible).map((h) => { const cs = getComputedStyle(h); return { tag: h.tagName.toLowerCase(), text: h.textContent.trim().slice(0, 40), family: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), size: parseFloat(cs.fontSize), weight: cs.fontWeight, tracking: cs.letterSpacing, upper: cs.textTransform, lh: cs.lineHeight }; });

  // accent usage
  let accentEls = 0; const accentWhere = {}; const accentRects = [];
  document.querySelectorAll("body *").forEach((el) => { if (!visible(el)) return; const cs = getComputedStyle(el); const used = []; 
    if (near(rgba(cs.backgroundColor))) used.push("bg");
    if (near(rgba(cs.color)) && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) used.push("text");
    if (cs.borderTopWidth !== "0px" && cs.borderTopStyle !== "none" && near(rgba(cs.borderTopColor))) used.push("border");
    if (el instanceof SVGElement) { if (cs.fill.startsWith("rgb") && near(rgba(cs.fill))) used.push("fill"); if (cs.stroke.startsWith("rgb") && near(rgba(cs.stroke))) used.push("stroke"); }
    if (used.length) { accentEls++; const key = used.join("+") + " <" + el.tagName.toLowerCase() + "> " + (el.textContent || "").trim().slice(0, 24).replace(/\s+/g, " "); accentWhere[key] = (accentWhere[key] || 0) + 1; if (used.includes("bg")) { const c = clip(abs(el)); if (c) accentRects.push(c); } } });

  return { pageW, pageH, bands, bodyBg, htmlBg, imgs, svgs, textRects, census, cards, radii, shadowEls, shadowSamples, headings, accentEls, accentWhere, accentRects };
};

// union area of rects on a grid (cell px)
function unionArea(rects, W, H, cell = 4, vp = null) {
  const gw = Math.ceil(W / cell), gh = Math.ceil(H / cell);
  const g = new Uint8Array(gw * gh);
  for (const r of rects) {
    const x0 = Math.max(0, Math.floor(r.x / cell)), x1 = Math.min(gw, Math.ceil((r.x + r.w) / cell));
    const y0 = Math.max(0, Math.floor(r.y / cell)), y1 = Math.min(gh, Math.ceil((r.y + r.h) / cell));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) g[y * gw + x] = 1;
  }
  return { grid: g, gw, gh, area: g.reduce((a, b) => a + b, 0) * cell * cell };
}

async function bandLuma(buf, info, y, h) {
  const top = Math.max(0, Math.round(y)), height = Math.min(info.height - top, Math.round(h));
  if (height < 1) return null;
  const { data, info: i2 } = await sharp(buf).extract({ left: 0, top, width: info.width, height }).resize({ width: 160, fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let sum = 0, n = 0; const ls = [];
  for (let p = 0; p < data.length; p += 3) { const l = lstar(data[p], data[p + 1], data[p + 2]); sum += l; n++; ls.push(l); }
  ls.sort((a, b) => a - b);
  return { mean: sum / n, median: ls[Math.floor(n / 2)], min: ls[0], max: ls[n - 1] };
}

const browser = await chromium.launch();
const result = { base, date: new Date().toISOString(), accent: "#a89f94", pages: [] };
for (const route of routes) for (const sz of sizes) {
  const ctx = await browser.newContext({ viewport: { width: sz.w, height: sz.h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const resp = await page.goto(base + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const isSvg = (i) => /\.svg(&|\?|$)/i.test(decodeURIComponent(i.src));
  const split = (x) => { const svgImgs = x.imgs.filter(isSvg); x.imgs = x.imgs.filter((i) => !isSvg(i)); x.svgs = x.svgs.concat(svgImgs); return x; };
  // first-screen facts before scrolling
  const first = split(await page.evaluate(collect, ACCENT));
  await settle(page);
  const d = split(await page.evaluate(collect, ACCENT));
  const shot = await page.screenshot({ fullPage: true, type: "png" });
  const info = await sharp(shot).metadata();
  const W = d.pageW, H = d.pageH;
  const scale = info.width / W;
  // bands -> L*
  const bands = [];
  for (const b of d.bands) {
    const lum = await bandLuma(shot, info, b.y * scale, b.h * scale);
    const css = b.cssBg[3] > 0.5 ? b.cssBg : (d.bodyBg[3] > 0.5 ? d.bodyBg : d.htmlBg);
    const cssL = lstar(css[0], css[1], css[2]);
    const kind = b.coverImage || b.hasBgImg ? "photo" : "flat";
    bands.push({ name: b.name, tag: b.tag, text: b.text, y: Math.round(b.y), h: Math.round(b.h), heightShare: +(b.h / H).toFixed(4), kind, cssBg: `rgb(${css.slice(0, 3).join(",")})`, cssL: +cssL.toFixed(1), renderedL: +lum.mean.toFixed(1), renderedMedian: +lum.median.toFixed(1), renderedTone: lum.mean >= 50 ? "light" : "dark", tone: (kind === "photo" || b.name === "header" ? lum.mean : cssL) >= 50 ? "light" : "dark" });
  }
  // whole-page row rhythm from screenshot (independent of band detection)
  const { data: rows } = await sharp(shot).resize({ width: 64, height: Math.round(info.height / 4), fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rh = Math.round(info.height / 4); let lightRows = 0, sumL = 0;
  for (let r = 0; r < rh; r++) { let s = 0; for (let x = 0; x < 64; x++) { const o = (r * 64 + x) * 3; s += lstar(rows[o], rows[o + 1], rows[o + 2]); } const m = s / 64; sumL += m; if (m >= 50) lightRows++; }
  { const h = bands.find((b) => b.name === "header"); const nx = bands.find((b) => b.name !== "header"); if (h && nx && nx.y < h.y + h.h - 2) { h.overlay = true; h.heightShare = 0; } }
  const lightBandShare = bands.filter((b) => b.tone === "light").reduce((a, b) => a + b.heightShare, 0);
  const darkBandShare = bands.filter((b) => b.tone === "dark").reduce((a, b) => a + b.heightShare, 0);
  const renderedLightShare = bands.filter((b) => b.renderedTone === "light").reduce((a, b) => a + b.heightShare, 0);
  // areas
  const raster = unionArea(d.imgs, W, H);
  const svg = unionArea(d.svgs, W, H);
  const cardArea = unionArea(d.cards, W, H);
  const cardsRounded = d.cards.filter((c) => c.hasRadius);
  const accentArea = unionArea(d.accentRects, W, H).area;
  const pageArea = W * H;
  // flat colour block area = page minus raster (what is not photo is ground/flat colour), svg reported separately
  // first screen
  const vw = sz.w, vh = sz.h;
  const vpClip = (r) => { const x0 = Math.max(0, r.x), x1 = Math.min(vw, r.x + r.w), y0 = Math.max(0, r.y), y1 = Math.min(vh, r.y + r.h); return x1 > x0 && y1 > y0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null; };
  const fImg = first.imgs.map(vpClip).filter(Boolean), fTxt = first.textRects.map(vpClip).filter(Boolean), fSvg = first.svgs.map(vpClip).filter(Boolean);
  const ui = unionArea(fImg, vw, vh, 2), ut = unionArea(fTxt, vw, vh, 2), us = unionArea(fSvg, vw, vh, 2);
  // text over ground = text cells not covered by image; empty = neither image nor text nor svg
  let textOnGround = 0, empty = 0;
  for (let i = 0; i < ui.grid.length; i++) { const im = ui.grid[i], t = ut.grid[i], s = us.grid[i]; if (!im && t) textOnGround++; if (!im && !t && !s) empty++; }
  const cell = 2 * 2, vArea = vw * vh;
  const fs_ = { imageShare: +(ui.area / vArea).toFixed(3), textShare: +(ut.area / vArea).toFixed(3), textOnGroundShare: +(textOnGround * cell / vArea).toFixed(3), svgShare: +(us.area / vArea).toFixed(3), emptyGroundShare: +(empty * cell / vArea).toFixed(3) };

  // header-height bands only above fold -> the first-screen ground tone
  result.pages.push({
    route, width: sz.w, status: resp?.status(), pageW: W, pageH: H,
    bands,
    rhythm: { lightBandShare: +lightBandShare.toFixed(3), darkBandShare: +darkBandShare.toFixed(3), renderedLightShare: +renderedLightShare.toFixed(3), pixelRowLightShare: +(lightRows / rh).toFixed(3), meanL: +(sumL / rh).toFixed(1) },
    cards: { count: d.cards.length, roundedCount: cardsRounded.length, areaShare: +(cardArea.area / pageArea).toFixed(3), radii: [...new Set(d.cards.map((c) => c.radius))], withShadow: d.cards.filter((c) => c.shadow).length, withBorder: d.cards.filter((c) => c.border).length, withLabel: d.cards.filter((c) => c.label).length },
    radiiAllElements: d.radii, shadowElements: d.shadowEls, shadowSamples: d.shadowSamples,
    media: { rasterAreaShare: +(raster.area / pageArea).toFixed(3), svgAreaShare: +(svg.area / pageArea).toFixed(3), rasterCount: d.imgs.length, svgCount: d.svgs.length, imgs: d.imgs.map((i) => ({ src: i.src, w: Math.round(i.w), h: Math.round(i.h) })) },
    firstScreen: fs_,
    headings: d.headings, typeCensus: d.census,
    accent: { elements: d.accentEls, bgAreaShare: +(accentArea / pageArea).toFixed(4), where: d.accentWhere },
  });
  await ctx.close();
}
await browser.close();
fs.mkdirSync(outFile.replace(/\/[^/]+$/, ""), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(result, null, 1));
console.log("wrote", outFile, result.pages.length, "page runs");
