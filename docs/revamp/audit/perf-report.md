# Arlow site: performance, accessibility and SEO audit

Measured 2026-12-14 against the production build running at `http://localhost:3100` (Next.js 16, `next start`). No project files were changed. Raw data was kept in the Stage A session's scratch folder and is not in the repository; rerun Lighthouse and axe to regenerate it.

## How this was measured (read first)

- **Lighthouse 13.8.0**, Chromium 1243 (`/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`), `--headless=new --no-sandbox`, one run per route and mode. Mobile = Lighthouse default (Moto G Power emulation, simulated slow 4G + 4x CPU slowdown). Desktop = `--preset=desktop`.
- **This is a localhost run.** The server is on the same machine, so TTFB is about 10 ms and the network is essentially free. Throttled numbers are **simulated** (Lantern `throttlingMethod: simulate`) from a fast unthrottled trace; they are estimates, not field data. Real-world LCP on a CDN will include real TTFB and image transfer time.
- **INP cannot be measured** by a Lighthouse navigation run (it needs real user interactions). **TBT is used as the lab proxy for INP** below. Max Potential FID is also listed as a diagnostic.
- **Run-to-run variance**: TBT on mobile is noisy. Two extra mobile runs: `/` TBT 240 ms (run 1), 50 ms, 60 ms (Perf 96, 100, 100); `/blog` 220, 100, 70 ms (Perf 95, 97, 97); `/shop` 60, 140, 70 ms (Perf 98, 96, 97). LCP, CLS and Speed Index were stable across runs. The tables below use run 1.
- **404 page (\*)**: Lighthouse refuses to audit a page that returns HTTP 404 ("unable to reliably load the page ... Status code: 404"). To get numbers, I ran it through a small local measurement proxy on port 3199 that rewrote the 404 status of HTML responses to 200 (`proxy404.js`). Performance and accessibility numbers for the 404 page are valid. Its **SEO score of 58 is not meaningful**: `is-crawlable` fails because the page correctly carries `noindex` (expected for a 404), and `robots-txt`, `llms-txt` and `ard-schema` failed only because the proxy turned the 404 HTML response for `/robots.txt` and `/llms.txt` into a 200, which Lighthouse then parsed as an invalid file. On the real server, `robots-txt` is "not applicable" (the file is a 404).
- **Agentic Browsing (†)** is a new Lighthouse 13 category. It is reported for completeness, not part of the requested four.
- **axe-core** 4.x via `@axe-core/playwright`, tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`, at 1440x900 and 390x844. Each page was loaded to network idle, scrolled top to bottom to trigger reveal animations, returned to top, then waited 2.5 s before scanning.
- **Weight** was measured with Playwright plus the Chrome DevTools Protocol, cache disabled, summing `encodedDataLength` (bytes on the wire, gzip/br included) per request.

## Summary of problems

### Performance
1. Scores are high everywhere (mobile 95 to 100, desktop 100). CLS is 0 on every route.
2. **Mobile LCP is 2.1 to 2.4 s on the image-led pages** (`/shop` 2.4 s, `/about` 2.2 s, `/blog` 2.2 s, `/lookbook` 2.1 s), against 0.8 s on text-led pages. That is under the 2.5 s "good" line but close to it, and these are simulated localhost numbers. LCP images lack `fetchpriority="high"` on every image-LCP route (`lcp-discovery-insight` fails); on `/lookbook` and the desktop run of `/blog/on-quiet-forms` the LCP image is also `loading="lazy"`.
3. **Desktop LCP "element render delay" of 778 to 883 ms** on `/shop`, `/lookbook` and `/blog`: the image has loaded but is not shown yet. This matches the `.reveal` fade-in (product cards start at `opacity: 0` and fade in over 0.6 s); the motion probe found 4 of the 9 `/shop` cards inside the first viewport still hidden 300 ms after network idle.
4. **Main-thread work on mobile**: `/` and `/blog` TBT 240 ms and 220 ms in run 1 (Max Potential FID 500 ms and 400 ms). On `/` one 497 ms long task comes from `2gvu8dyrhibpa.js` (the framework/React chunk, 72 KB). Main-thread total on `/` is 2.3 s (script evaluation 1.0 s).
5. Same three warnings on every route: **unused JavaScript** about 27 to 29 KiB (in `2gvu8dyrhibpa.js`, 39% unused), **legacy JavaScript** 14 KiB (polyfills such as `Array.prototype.at`), and **one render-blocking stylesheet** (`25dmqo92drybx.css`, 8 KB, estimated saving 40 ms on `/` and 130 to 140 ms on the other routes on mobile).
6. **Oversized images (desktop)**: `/about` 57 KiB can be saved (workshop.webp served at 1920 wide for a 1295 px slot; not-fast.webp 1818x1280 for 1410x940); `/` 30 KiB (hero 1818x1280 for 1410x940; linen.png 640 wide for 418 px).
7. Every page prefetches the RSC payload of every visible link. `/shop` makes 26 prefetch requests (74,555 bytes) on load, which is 18% of the bytes.

### Accessibility
1. **Colour contrast (serious) on every route except the 404 page.** The shared footer newsletter "Subscribe" button is `#f5f3ef` on `#a89f94`, ratio **2.35:1** (needs 4.5:1). The accent CTA buttons ("Explore Collection" on `/`, "Contact for Availability" on the product page) are `#ffffff` on `#a89f94`, **2.6:1**. The `/lookbook` filter chips are `#888888` on `#ecebe7`, **2.97:1** (4 chips).
2. **Home statement paragraph**: a scroll-linked effect sets each word to `rgba(26,26,26,0.1)` until the reader scrolls far enough, giving **1.22:1** contrast. axe flags 27 words at page top, and 12 still sit at 10% alpha with the paragraph centred in the viewport. With reduced motion the words are drawn at full colour (only 2 contrast nodes left on `/`).
3. **`aria-hidden-focus` (serious) on `/shop/oren-mirror`**: the "You might also like" marquee duplicates its items in `<li aria-hidden="true">` elements, but the duplicated buttons stay focusable (6 nodes). Keyboard users tab into invisible-to-screen-reader content. This also costs the Lighthouse accessibility score (93) and the Agentic Browsing score (50).
4. **`label-content-name-mismatch` (serious) at 390 px**: lookbook tiles (10) and the product-page marquee tile (1) have `aria-label="Open <title>"` while the visible text inside is different. This breaks voice control ("click <visible text>").
5. Keyboard: on `/shop` all 15 first tab stops show a clear 2 px outline (`:focus-visible`, `outline: 2px solid currentColor`). A skip link is first. Product cards also reveal their name on focus. At 390 px the Cart button's ring is `rgba(26,26,26,0.7)`, a little weaker. Minor: when tabbing onto a card that is still fading in, the ring is faint until the 0.6 s reveal finishes (see `tab-shop-1440.png`).
6. Headings: one h1 per route. No h3 anywhere, and no level is skipped. The home h1 is the wordmark "ARLOW®" (weak for SEO, fine for a11y). Product page h2s are labels with colons ("DESCRIPTION:", "DIMENSIONS:"). Animated headings are split per letter but carry an `aria-label`, so their names are intact.
7. Images: **no `<img>` lacks an alt attribute.** `alt=""` is used for blog card images inside links that already have text, the author avatar, and the 404 hero, all of which are reasonable decorative uses.
8. **Reduced motion works**: with `prefers-reduced-motion: reduce`, all `.reveal` blocks and blur-text letters are visible at load, no CSS animations run, and the product-page marquee is stopped. With JavaScript disabled, the `<noscript>` style also shows all content.

### SEO
1. **No canonical link on any route.**
2. **No `/sitemap.xml` and no `/robots.txt`** (both 404). There is no `app/sitemap.ts` or `app/robots.ts`.
3. **og:image and twitter:image URLs are absolute to `http://localhost:3000`** (for example `http://localhost:3000/images/brand/og.png`). `metadataBase` falls back to localhost because `NEXT_PUBLIC_SITE_URL` / `VERCEL_*` were not set at build time. Shared links would show no image unless the env var is set for the production build. Note: port 3000 is not even the port this build is served on.
4. **og:title / og:description on `/shop`, `/about`, `/lookbook`, `/blog`, `/contact` and the 404 page are the site defaults**, not page-specific (only `/`, the product page and the blog post set their own). `og:url` is absent everywhere. `og:type` is present only on the blog post (`article`).
5. **No structured data** (no `application/ld+json`) on any route. Candidates: Product/Offer on product pages, Article/BlogPosting on posts, Organization and WebSite on home, BreadcrumbList.
6. No web app manifest, no apple-touch-icon, no `/favicon.ico` (404). Only `/icon.svg` from `app/icon.svg` is linked. `theme-color` is set (`#f5f3ef`).
7. Good: every route has a unique `<title>` and a meta description, `lang="en"`, one h1, and the 404 page sends a real 404 status plus `noindex`. Lighthouse SEO is 100 on all real routes. Its canonical audit does not fail when a canonical is simply absent.

### Weight
- `/` initial load: 31 requests, 384,771 bytes (518,924 after a full scroll, 47 requests). `/shop`: 53 requests, 420,356 bytes (435,301 after a full scroll).
- JS is about 153 to 158 KB compressed (10 to 12 files), the single largest category. CSS is one 8,188-byte file. Fonts are 3 preloaded woff2 files totalling 102,671 bytes (Inter 48,560, Inter Tight 45,216, Bebas Neue 8,895), so 2 variable families plus a display face.
- Images are served well: all through `next/image` as AVIF, the largest transferred is 36,066 bytes (home hero). `/shop` product thumbnails are about 8 to 10 KB each.
- Source folder `public/images` is 36,767,990 bytes (36 MB, 114 files). The largest is 1,037,852 bytes. 34 files are byte-identical duplicates of another file (16 distinct images copied between `products/` and `blog/`). This does not reach users, since `next/image` re-encodes, except where a raw file is used directly: the og:image URLs point at raw files (`og.png` 259,095 bytes at 2048x1075; `products/oren-mirror/main.jpg` 383,527 bytes; `blog/on-quiet-forms.jpg` 459,705 bytes).

## 1. Lighthouse

### 1.1 Scores and metrics

| Route | Mode | Perf | A11y | BP | SEO | Agentic† | FCP | LCP | CLS | TBT | Speed Index | Page weight |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 96 | 96 | 100 | 100 | 100 | 0.8 s | 0.8 s | 0 | 240 ms | 1.0 s | 340 KiB |
| / | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.2 s | 0 | 0 ms | 0.7 s | 473 KiB |
| /shop | mobile | 98 | 96 | 100 | 100 | 100 | 0.8 s | 2.4 s | 0 | 60 ms | 1.0 s | 430 KiB |
| /shop | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.6 s | 0 | 10 ms | 0.4 s | 412 KiB |
| /shop/oren-mirror | mobile | 100 | 93 | 100 | 100 | 50 | 0.8 s | 1.3 s | 0 | 90 ms | 0.8 s | 413 KiB |
| /shop/oren-mirror | desktop | 100 | 93 | 100 | 100 | 50 | 0.2 s | 0.3 s | 0 | 0 ms | 0.2 s | 392 KiB |
| /about | mobile | 99 | 96 | 100 | 100 | 100 | 0.8 s | 2.2 s | 0 | 60 ms | 0.8 s | 330 KiB |
| /about | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.6 s | 0 | 10 ms | 0.9 s | 466 KiB |
| /lookbook | mobile | 99 | 96 | 100 | 100 | 100 | 0.8 s | 2.1 s | 0 | 80 ms | 0.9 s | 422 KiB |
| /lookbook | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.5 s | 0 | 0 ms | 0.3 s | 369 KiB |
| /blog | mobile | 95 | 96 | 100 | 100 | 100 | 0.8 s | 2.2 s | 0 | 220 ms | 0.8 s | 423 KiB |
| /blog | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.6 s | 0 | 0 ms | 0.3 s | 444 KiB |
| /blog/on-quiet-forms | mobile | 99 | 96 | 100 | 100 | 100 | 0.8 s | 0.8 s | 0 | 90 ms | 0.8 s | 361 KiB |
| /blog/on-quiet-forms | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.5 s | 0 | 0 ms | 0.2 s | 392 KiB |
| /contact | mobile | 100 | 96 | 100 | 100 | 100 | 0.8 s | 0.8 s | 0 | 70 ms | 1.1 s | 326 KiB |
| /contact | desktop | 100 | 96 | 100 | 100 | 100 | 0.2 s | 0.2 s | 0 | 10 ms | 0.5 s | 329 KiB |
| /does-not-exist (404)* | mobile | 99 | 100 | 100 | 58 | 50 | 0.8 s | 0.8 s | 0 | 100 ms | 0.8 s | 286 KiB |
| /does-not-exist (404)* | desktop | 100 | 100 | 100 | 58 | 50 | 0.2 s | 0.2 s | 0 | 0 ms | 0.2 s | 291 KiB |

### 1.2 LCP element and LCP breakdown

| Route | Mode | LCP element (selector) | Label / snippet | LCP subparts | LCP discovery checks |
|---|---|---|---|---|---|
| / | mobile | `section.relative > div.frame > div.tablet:hidden > p.type-body` | Objects shaped for lived spaces, Furniture built from solid materials  | timeToFirstByte:17ms, elementRenderDelay:145ms | n/a (text LCP) |
| / | desktop | `div.frame > div > div.hidden > p.type-body` | Objects shaped for lived spaces, Furniture built from solid materials  | timeToFirstByte:10ms, elementRenderDelay:121ms | n/a (text LCP) |
| /shop | mobile | `ul.grid > li.reveal > a.group > img.object-cover` | Oren Mirror | timeToFirstByte:8ms, resourceLoadDelay:11ms, resourceLoadDuration:508ms, elementRenderDelay:86ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /shop | desktop | `ul.grid > li.reveal > a.group > img.object-cover` | Oren Mirror | timeToFirstByte:16ms, resourceLoadDelay:31ms, resourceLoadDuration:279ms, elementRenderDelay:837ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /shop/oren-mirror | mobile | `article.frame > div.flex > div.relative > img.object-cover` | Oren Mirror | timeToFirstByte:7ms, resourceLoadDelay:60ms, resourceLoadDuration:29ms, elementRenderDelay:65ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /shop/oren-mirror | desktop | `article.frame > div.flex > div.relative > img.object-cover` | Oren Mirror | timeToFirstByte:8ms, resourceLoadDelay:30ms, resourceLoadDuration:19ms, elementRenderDelay:66ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /about | mobile | `main#main > div.frame > div.relative > img.object-cover` | Two makers sanding and marking timber at a workbench in the Arlow work | timeToFirstByte:7ms, resourceLoadDelay:14ms, resourceLoadDuration:481ms, elementRenderDelay:39ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /about | desktop | `main#main > div.frame > div.relative > img.object-cover` | Two makers sanding and marking timber at a workbench in the Arlow work | timeToFirstByte:11ms, resourceLoadDelay:18ms, resourceLoadDuration:1813ms, elementRenderDelay:60ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /lookbook | mobile | `ul.mt-10 > li.reveal > button.group > img.object-cover` | The Sunday Table | timeToFirstByte:8ms, resourceLoadDelay:104ms, resourceLoadDuration:555ms, elementRenderDelay:49ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=false |
| /lookbook | desktop | `ul.mt-10 > li.reveal > button.group > img.object-cover` | Wood and Afternoon Light | timeToFirstByte:10ms, resourceLoadDelay:85ms, resourceLoadDuration:12ms, elementRenderDelay:778ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=false |
| /blog | mobile | `article.py-10 > a.group > div.relative > img.object-cover` | article.py-10 > a.group > div.relative > img.object-cover | timeToFirstByte:8ms, resourceLoadDelay:22ms, resourceLoadDuration:564ms, elementRenderDelay:81ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /blog | desktop | `article.py-10 > a.group > div.relative > img.object-cover` | article.py-10 > a.group > div.relative > img.object-cover | timeToFirstByte:10ms, resourceLoadDelay:51ms, resourceLoadDuration:37ms, elementRenderDelay:883ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=true |
| /blog/on-quiet-forms | mobile | `div.mx-auto > div.mt-10 > div.type-body > p` | Every studio has a first question. Ours was simple, and it took us alm | timeToFirstByte:11ms, elementRenderDelay:120ms | n/a (text LCP) |
| /blog/on-quiet-forms | desktop | `div.mx-auto > div.mt-10 > div.type-body > img.h-auto` | A wooden chair on a soft rug in natural light | timeToFirstByte:13ms, resourceLoadDelay:109ms, resourceLoadDuration:12ms, elementRenderDelay:98ms | priorityHinted=false, requestDiscoverable=true, eagerlyLoaded=false |
| /contact | mobile | `div.frame > div.tablet:hidden > div.w-[258px] > p.type-body` | We’re based in a small workshop and studio. For inquiries, custom proj | timeToFirstByte:11ms, elementRenderDelay:103ms | n/a (text LCP) |
| /contact | desktop | `div > div.hidden > div.w-[258px] > p.type-body` | We’re based in a small workshop and studio. For inquiries, custom proj | timeToFirstByte:13ms, elementRenderDelay:138ms | n/a (text LCP) |
| /does-not-exist (404)* | mobile | `body > main.relative > div.frame > p.text-[186px]` | 404 | timeToFirstByte:45ms, elementRenderDelay:120ms | n/a (text LCP) |
| /does-not-exist (404)* | desktop | `body > main.relative > div.frame > p.ml-5` | 404 | timeToFirstByte:11ms, elementRenderDelay:115ms | n/a (text LCP) |

### 1.3 Failing audits per route (score < 0.9; opportunities, diagnostics and insights)

Key details behind the recurring items:
- `unused-javascript`: `/_next/static/chunks/2gvu8dyrhibpa.js` 71,965 bytes, 27,892 bytes (38.8%) unused (home, mobile).
- `legacy-javascript-insight`: same chunk, 13,920 bytes of polyfills or transforms (for example `Array.prototype.at`).
- `render-blocking-insight`: `/_next/static/chunks/25dmqo92drybx.css` (8,188 bytes).
- `mainthread-work-breakdown` on `/` mobile: 2.3 s total (script evaluation 1,003 ms, other 837 ms, style/layout 217 ms). `bootup-time` 1.0 s, of which `2gvu8dyrhibpa.js` takes 924 ms. Long tasks: 497 ms (`2gvu8dyrhibpa.js`), 101 ms (document), 69 ms, 63 ms (`2dwdhs5nzdm-2.js`).
- `/blog` mobile long tasks: 399 ms and 98 ms (`2dwdhs5nzdm-2.js`), 60 ms, 55 ms, 53 ms.
- `image-delivery-insight`: `/about` desktop workshop.webp (79,277 bytes, 39,426 bytes wasted, 1920x1158 served for 1295x863) and not-fast.webp (43,189 bytes, 18,588 wasted). `/` desktop linen.png (29,799, 15,806 wasted) and hero.jpg (35,646, 15,342 wasted).
- `aria-hidden-focus`, `label-content-name-mismatch`, `color-contrast`: see section 2. `agent-accessibility-tree` fails on the product page for the same `aria-hidden-focus` reason.
- `network-dependency-tree-insight` scores 0 on all routes. This is an informational chain-length insight (fonts and CSS chained off the document) with 0 ms metric savings.
- The 404 rows `is-crawlable`, `robots-txt`, `llms-txt` and `ard-schema` are explained at the top of this report (the first is expected `noindex`; the others are proxy artifacts).


**/**

| Audit | Mobile | Desktop |
|---|---|---|
| total-blocking-time | score 0.86, 240 ms | pass |
| max-potential-fid | score 0.08, 500 ms | pass |
| mainthread-work-breakdown | score 0, 2.3 s (metric savings TBT 250 ms) | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 27 KiB |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 40 ms (metric savings FCP 50 ms, LCP 50 ms) | score 0.5 |
| image-delivery-insight | pass | score 0.5, Est savings of 30 KiB |

**/shop**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.79, 160 ms | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 27 KiB |
| lcp-discovery-insight | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms) | score 0.5 |

**/shop/oren-mirror**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.71, 190 ms | pass |
| aria-hidden-focus | score 0 | score 0 |
| color-contrast | score 0 | score 0 |
| label-content-name-mismatch | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 29 KiB | score 0.5, Est savings of 29 KiB |
| agent-accessibility-tree | score 0 | score 0 |
| lcp-discovery-insight | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 130 ms (metric savings FCP 150 ms) | score 0.5 |

**/about**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.8, 160 ms | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 27 KiB |
| lcp-discovery-insight | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms) | score 0.5, Est savings of 20 ms |
| image-delivery-insight | pass | score 0, Est savings of 57 KiB (metric savings LCP 50 ms) |

**/lookbook**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.63, 210 ms | pass |
| color-contrast | score 0 | score 0 |
| label-content-name-mismatch | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 28 KiB |
| lcp-discovery-insight | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms) | score 0.5 |

**/blog**

| Audit | Mobile | Desktop |
|---|---|---|
| total-blocking-time | score 0.88, 220 ms | pass |
| max-potential-fid | score 0.17, 400 ms | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 28 KiB |
| lcp-discovery-insight | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms) | score 0.5 |

**/blog/on-quiet-forms**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.55, 230 ms | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 27 KiB |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms, LCP 150 ms) | score 0.5 |
| lcp-discovery-insight | pass | score 0 |

**/contact**

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.69, 190 ms | pass |
| color-contrast | score 0 | score 0 |
| unused-javascript | score 0.5, Est savings of 27 KiB | score 0.5, Est savings of 27 KiB |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 130 ms (metric savings FCP 150 ms, LCP 150 ms) | score 0.5 |

**/does-not-exist (404)***

| Audit | Mobile | Desktop |
|---|---|---|
| max-potential-fid | score 0.56, 230 ms | pass |
| unused-javascript | score 0.5, Est savings of 29 KiB | score 0.5, Est savings of 29 KiB |
| is-crawlable | score 0 | score 0 |
| robots-txt | score 0, 1 error found | score 0, 1 error found |
| llms-txt | score 0 | score 0 |
| ard-schema | score 0 | score 0 |
| legacy-javascript-insight | score 0.5, Est savings of 14 KiB | score 0.5, Est savings of 14 KiB |
| network-dependency-tree-insight | score 0 | score 0 |
| render-blocking-insight | score 0, Est savings of 140 ms (metric savings FCP 150 ms, LCP 150 ms) | score 0.5 |


## 2. Accessibility

### 2.1 axe-core violations

| Route | Viewport | Rule | Impact | Nodes | Example selector | Detail |
|---|---|---|---|---|---|---|
| / | 1440x900 | color-contrast | serious | 29 | `.gap-3 > span` | Element has insufficient color contrast of 2.6 (foreground color: #ffffff, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast ra |
| /shop | 1440x900 | color-contrast | serious | 1 | `.bg-accent` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /shop/oren-mirror | 1440x900 | aria-hidden-focus | serious | 6 | `.w-\[373px\].shrink-0[aria-hidden="true"]:nth-child(7)` | Fix all of the following:   Focusable content should be disabled, be removed from the DOM, or not be hidden with aria-hidden |
| /shop/oren-mirror | 1440x900 | color-contrast | serious | 2 | `.gap-3 > span` | Element has insufficient color contrast of 2.6 (foreground color: #ffffff, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast ra |
| /about | 1440x900 | color-contrast | serious | 1 | `.type-label` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /lookbook | 1440x900 | color-contrast | serious | 5 | `.bg-chip.text-chip-text.hover\:text-foreground:nth-child(2)` | Element has insufficient color contrast of 2.97 (foreground color: #888888, background color: #ecebe7, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /blog | 1440x900 | color-contrast | serious | 1 | `.type-label` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /blog/on-quiet-forms | 1440x900 | color-contrast | serious | 1 | `.bg-accent` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /contact | 1440x900 | color-contrast | serious | 1 | `.rounded-lg` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /does-not-exist | 1440x900 | none | - | 0 | - | - |
| / | 390x844 | color-contrast | serious | 29 | `.gap-3 > span` | Element has insufficient color contrast of 2.6 (foreground color: #ffffff, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast ra |
| /shop | 390x844 | color-contrast | serious | 1 | `.bg-accent` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /shop/oren-mirror | 390x844 | aria-hidden-focus | serious | 6 | `.w-\[373px\].shrink-0[aria-hidden="true"]:nth-child(7)` | Fix all of the following:   Focusable content should be disabled, be removed from the DOM, or not be hidden with aria-hidden |
| /shop/oren-mirror | 390x844 | color-contrast | serious | 2 | `.gap-3 > span` | Element has insufficient color contrast of 2.6 (foreground color: #ffffff, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast ra |
| /shop/oren-mirror | 390x844 | label-content-name-mismatch | serious | 1 | `.w-\[373px\].shrink-0:nth-child(1) > .text-left[aria-label="Open Oren Mirror"][type="button"]` | Text inside the element is not included in the accessible name |
| /about | 390x844 | color-contrast | serious | 1 | `.type-label` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /lookbook | 390x844 | color-contrast | serious | 5 | `.bg-chip.text-chip-text.hover\:text-foreground:nth-child(2)` | Element has insufficient color contrast of 2.97 (foreground color: #888888, background color: #ecebe7, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /lookbook | 390x844 | label-content-name-mismatch | serious | 10 | `button[aria-label="Open The Sunday Table"]` | Text inside the element is not included in the accessible name |
| /blog | 390x844 | color-contrast | serious | 1 | `.type-label` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /blog/on-quiet-forms | 390x844 | color-contrast | serious | 1 | `.bg-accent` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /contact | 390x844 | color-contrast | serious | 1 | `.rounded-lg` | Element has insufficient color contrast of 2.35 (foreground color: #f5f3ef, background color: #a89f94, font size: 12.0pt (16px), font weight: normal). Expected contrast r |
| /does-not-exist | 390x844 | none | - | 0 | - | - |

axe "incomplete" (needs manual review, mostly text over images or gradients): 1440x900 /: color-contrast 36; 1440x900 /about: color-contrast 24; 1440x900 /contact: color-contrast 17; 1440x900 /does-not-exist: color-contrast 5; 390x844 /: color-contrast 33; 390x844 /about: color-contrast 24; 390x844 /contact: color-contrast 14; 390x844 /does-not-exist: color-contrast 5

### 2.2 Keyboard tab order on /shop at 1440x900 (first 15)

| # | Element | Accessible text | :focus-visible | Visible focus style | Focus style (outline) | Background behind |
|---|---|---|---|---|---|---|
| 1 | `a[href="#main"]` | Skip to content | true | yes | solid 2px rgb(26, 26, 26) | rgb(255, 255, 255) |
| 2 | `a[href="/shop"]` | Shop Shop | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 3 | `a[href="/about"]` | About About | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 4 | `a[href="/"]` | Arlow — home | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 5 | `a[href="/contact"]` | Contact Contact | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 6 | `a[href="/blog"]` | Blog Blog | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 7 | `a[href="/shop/oren-mirror"]` | OREN MIRROR View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 8 | `a[href="/shop/brant-pedestal"]` | BRANT PEDESTAL View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 9 | `a[href="/shop/noma-tray"]` | NOMA TRAY View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 10 | `a[href="/shop/lune-side-table"]` | LUNE SIDE TABLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 11 | `a[href="/shop/hald-open-shelf"]` | HALD OPEN SHELF View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 12 | `a[href="/shop/mira-console"]` | MIRA CONSOLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 13 | `a[href="/shop/vale-bench"]` | VALE BENCH View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 14 | `a[href="/shop/soren-dining-table"]` | SOREN DINING TABLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 15 | `a[href="/shop/alder-chair"]` | ALDER CHAIR View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |

### 2.2b Keyboard tab order on /shop at 390x844 (first 15)

| # | Element | Accessible text | :focus-visible | Visible focus style | Focus style (outline) | Background behind |
|---|---|---|---|---|---|---|
| 1 | `a[href="#main"]` | Skip to content | true | yes | solid 2px rgb(26, 26, 26) | rgb(255, 255, 255) |
| 2 | `a[href="/"]` | Arlow — home | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 3 | `button` | Cart | true | yes | solid 2px rgba(26, 26, 26, 0.7) | rgb(245, 243, 239) |
| 4 | `button` | Open menu | true | yes | solid 2px rgb(26, 26, 26) | rgb(245, 243, 239) |
| 5 | `a[href="/shop/oren-mirror"]` | OREN MIRROR View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 6 | `a[href="/shop/brant-pedestal"]` | BRANT PEDESTAL View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 7 | `a[href="/shop/noma-tray"]` | NOMA TRAY View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 8 | `a[href="/shop/lune-side-table"]` | LUNE SIDE TABLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 9 | `a[href="/shop/hald-open-shelf"]` | HALD OPEN SHELF View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 10 | `a[href="/shop/mira-console"]` | MIRA CONSOLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 11 | `a[href="/shop/vale-bench"]` | VALE BENCH View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 12 | `a[href="/shop/soren-dining-table"]` | SOREN DINING TABLE View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 13 | `a[href="/shop/alder-chair"]` | ALDER CHAIR View | true | yes | solid 2px rgb(26, 26, 26) | rgb(231, 227, 220) |
| 14 | `a[href="/"]` | Home | true | yes | solid 2px rgb(245, 243, 239) | rgb(26, 26, 26) |
| 15 | `a[href="/shop"]` | Shop | true | yes | solid 2px rgb(245, 243, 239) | rgb(26, 26, 26) |

### 2.3 Heading outline (h1-h3) per route

| Route | Headings (in DOM order) | h1 count |
|---|---|---|
| / | H1: ARLOW®<br>H2: Collection 01 — Quiet Forms<br>H2: Materials<br>H2: Styled in Real Spaces<br>H2: Subscribe to Our Newsletter | 1 |
| /shop | H1: Furniture & Objects<br>H2: Subscribe to Our Newsletter | 1 |
| /shop/oren-mirror | H1: Oren Mirror<br>H2: DESCRIPTION:<br>H2: DIMENSIONS:<br>H2: MATERIALS:<br>H2: LEAD TIME<br>H2: Care:<br>H2: You might also like<br>H2: Subscribe to Our Newsletter | 1 |
| /about | H1: About Arlow<br>H2: Arlow is not fast furniture.<br>H2: Subscribe to Our Newsletter | 1 |
| /lookbook | H1: Gallery<br>H2: Subscribe to Our Newsletter | 1 |
| /blog | H1: Journal<br>H2: On Quiet Forms: Where Arlow Began<br>H2: Soft Structure: Designing for the Edges of a Room<br>H2: Still Objects: Small Things That Hold a Room Together<br>H2: Why We Make Slowly<br>H2: Caring for Solid Wood: A Simple Guide<br>H2: Living With Fewer, Better Things<br>H2: Inside the Workshop: Making the Alder Chair<br>H2: How to Style an Entryway That Welcomes You Home<br>H2: Subscribe to Our Newsletter | 1 |
| /blog/on-quiet-forms | H1: On Quiet Forms: Where Arlow Began<br>H2: It started with a chair<br>H2: Then a table to hold it<br>H2: And a bench for everything else<br>H2: Why quiet matters<br>H2: You might also like<br>H2: Subscribe to Our Newsletter | 1 |
| /contact | H1: Contact Us<br>H2: Subscribe to Our Newsletter | 1 |
| /does-not-exist | H1: 404 — Page not found | 1 |

### 2.4 Images and alt text (1440x900, after full scroll)

| Route | `<img>` total | alt missing | alt="" (decorative) | alt with text | Notes on alt="" images |
|---|---|---|---|---|---|
| / | 11 | 0 | 0 | 11 | - |
| /shop | 11 | 0 | 0 | 11 | - |
| /shop/oren-mirror | 18 | 0 | 0 | 18 | - |
| /about | 5 | 0 | 0 | 5 | - |
| /lookbook | 12 | 0 | 0 | 12 | - |
| /blog | 10 | 0 | 8 | 2 | on-quiet-forms.jpg (inside link with text), soft-structure.jpg (inside link with text), still-objects.jpg (inside link with text), why-we-make-slowly.jpg (inside link with text), caring-for-solid-wood.jpg (inside link with text), living-with-fewer-things.jpg (inside link with text), making-the-alder-chair.jpg (inside link with text), styling-an-entryway.jpg (inside link with text) |
| /blog/on-quiet-forms | 8 | 0 | 4 | 4 | elin-marsh.jpg, on-quiet-forms.jpg (inside link with text), soft-structure.jpg (inside link with text), still-objects.jpg (inside link with text) |
| /contact | 3 | 0 | 0 | 3 | - |
| /does-not-exist | 1 | 0 | 1 | 0 | hero.png |

### 2.5 prefers-reduced-motion

Probe counts at load (networkidle + 300 ms, no scroll) and after a full scroll. "hidden" = computed opacity < 0.05. `reveal` = `.reveal` blocks, `chars` = `.blur-text-char` letters, `hidden text els` = h1-h3/p/a/img/button with effective (ancestor-multiplied) opacity < 0.05.

| Route | Mode | reveal hidden / total (load) | of which in viewport | chars hidden / total (load) | hidden text els (load) | running animations (load) | after scroll: anything hidden? | running after scroll |
|---|---|---|---|---|---|---|---|---|
| / | no-preference | 10/10 | 0 | 50/56 | 16 | 1 (blur-in) | no | 0 |
| / | reduce | 0/10 | 0 | 0/56 | 0 | 0 | no | 0 |
| /shop | no-preference | 5/9 | 4 | 0/17 | 10 | 9 (blur-in) | no | 0 |
| /shop | reduce | 0/9 | 0 | 0/17 | 0 | 0 | no | 0 |
| /shop/oren-mirror | no-preference | 0/0 | 0 | 0/0 | 0 | 1 (marquee) | no | 1 (marquee) |
| /shop/oren-mirror | reduce | 0/0 | 0 | 0/0 | 0 | 0 | no | 0 |
| /about | no-preference | 0/0 | 0 | 24/34 | 0 | 4 (blur-in) | no | 0 |
| /about | reduce | 0/0 | 0 | 0/34 | 0 | 0 | no | 0 |
| /lookbook | no-preference | 6/10 | 0 | 0/7 | 12 | 2 (blur-in) | no | 0 |
| /lookbook | reduce | 0/10 | 0 | 0/7 | 0 | 0 | no | 0 |
| /blog | no-preference | 7/8 | 1 | 0/7 | 35 | 2 (blur-in) | no | 0 |
| /blog | reduce | 0/8 | 0 | 0/7 | 0 | 0 | no | 0 |
| /blog/on-quiet-forms | no-preference | 3/3 | 0 | 2/28 | 6 | 23 (blur-in) | no | 0 |
| /blog/on-quiet-forms | reduce | 0/3 | 0 | 0/28 | 0 | 0 | no | 0 |
| /contact | no-preference | 0/0 | 0 | 0/9 | 0 | 3 (blur-in) | no | 0 |
| /contact | reduce | 0/0 | 0 | 0/9 | 0 | 0 | no | 0 |
| /does-not-exist | no-preference | 0/0 | 0 | 0/0 | 0 | 0 | no | 0 |
| /does-not-exist | reduce | 0/0 | 0 | 0/0 | 0 | 0 | no | 0 |

JavaScript disabled (noscript fallback): /: reveal hidden 0, chars hidden 0; /shop: reveal hidden 0, chars hidden 0; /about: reveal hidden 0, chars hidden 0.


### 2.6 Colour contrast notes

| Where | Element | Foreground / background | Ratio | Needed | Routes |
|---|---|---|---|---|---|
| Footer newsletter | "Subscribe" submit button (`button.type-label.bg-accent`) | #f5f3ef on #a89f94 | 2.35:1 | 4.5:1 | all except 404 |
| Accent CTA | "Explore Collection" (`.gap-3 > span`) | #ffffff on #a89f94 | 2.6:1 | 4.5:1 | / |
| Accent CTA | "Contact for Availability" | #ffffff on #a89f94 | 2.6:1 | 4.5:1 | /shop/oren-mirror |
| Lookbook filters | unselected chips (`.bg-chip.text-chip-text`, `aria-pressed="false"`) | #888888 on #ecebe7 | 2.97:1 | 4.5:1 | /lookbook (4 chips) |
| Home statement | scroll-filled words (`p.type-statement span`, inline `color: rgba(26,26,26,0.1)`) | #dfddda effective on #f5f3ef | 1.22:1 | 3:1 (56 px text) | / (27 words at page top; 12 of 28 still at 10% alpha with the paragraph centred in the viewport; 0 with reduced motion) |

With `prefers-reduced-motion: reduce`, axe on `/` at 1440x900 finds only 2 contrast nodes (Explore Collection and footer Subscribe), against 29 without it.

## 3. SEO

### 3.1 Per-route head tags

| Route | Status | `<title>` | meta description | canonical | robots meta | lang | h1 | JSON-LD |
|---|---|---|---|---|---|---|---|---|
| / | 200 | Arlow | Quiet, Handmade Solid Wood Furniture (44 ch) | Arlow designs calm, made-to-order furniture and objects in solid oak, ash and walnut. Built by hand, finished in natural oils, made to last. (140 ch) | absent | absent | en | 1 | none |
| /shop | 200 | Shop | Arlow (12 ch) | Furniture & objects designed in-house and produced in limited batches. (70 ch) | absent | absent | en | 1 | none |
| /shop/oren-mirror | 200 | Oren Mirror | Arlow (19 ch) | A simple round held in a deep, hand-turned frame. The Oren Mirror is designed to catch light rather than dominate a wall: hang it low in a hallway, above a console, or lean it against the wall for a softer, more casual look. (224 ch) | absent | absent | en | 1 | none |
| /about | 200 | About | Arlow (13 ch) | Arlow began as a small workshop focused on proportion and restraint. (68 ch) | absent | absent | en | 1 | none |
| /lookbook | 200 | Lookbook | Arlow (16 ch) | Arlow pieces styled in real homes and in the workshop. (54 ch) | absent | absent | en | 1 | none |
| /blog | 200 | Journal | Arlow (15 ch) | Material studies, process insights, studio updates. (51 ch) | absent | absent | en | 1 | none |
| /blog/on-quiet-forms | 200 | On Quiet Forms: Where Arlow Began | Arlow (41 ch) | How one question, and forty drawings of a single chair, became the collection that defined Arlow. (97 ch) | absent | absent | en | 1 | none |
| /contact | 200 | Contact | Arlow (15 ch) | For inquiries, custom projects, or trade partnerships, write to hello@arlowstudio.com. (86 ch) | absent | absent | en | 1 | none |
| /does-not-exist | 404 | Page not found | Arlow (22 ch) | Arlow designs calm, made-to-order furniture and objects in solid oak, ash and walnut. Built by hand, finished in natural oils, made to last. (140 ch) | absent | noindex | en | 1 | none |

### 3.2 Social tags

| Route | og:title | og:description | og:image | og:type | og:url | twitter:card |
|---|---|---|---|---|---|---|
| / | Arlow | Quiet, Handmade Solid Wood Furniture | Arlow designs calm, made-to-order furniture and objects in solid oak, ash and wa... | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /shop | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /shop/oren-mirror | Oren Mirror | Arlow | A simple round held in a deep, hand-turned frame. The Oren Mirror is designed to... | http://localhost:3000/images/products/oren-mirror/main.jpg | absent | absent | summary_large_image |
| /about | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /lookbook | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /blog | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /blog/on-quiet-forms | On Quiet Forms: Where Arlow Began | Arlow | How one question, and forty drawings of a single chair, became the collection th... | http://localhost:3000/images/blog/on-quiet-forms.jpg | article | absent | summary_large_image |
| /contact | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |
| /does-not-exist | Arlow | Quiet, Handmade Solid Wood Furniture | (site default description) | http://localhost:3000/images/brand/og.png | absent | absent | summary_large_image |

### 3.3 Site-level files

| URL | Status | Content-Type | Bytes |
|---|---|---|---|
| /sitemap.xml | 404 | text/html; charset=utf-8 | 17998 |
| /robots.txt | 404 | text/html; charset=utf-8 | 17998 |
| /manifest.webmanifest | 404 | text/html; charset=utf-8 | 17998 |
| /manifest.json | 404 | text/html; charset=utf-8 | 17998 |
| /site.webmanifest | 404 | text/html; charset=utf-8 | 17998 |
| /favicon.ico | 404 | text/html; charset=utf-8 | 17998 |
| /icon.svg | 200 | image/svg+xml | 669 |
| /apple-icon.png | 404 | text/html; charset=utf-8 | 17998 |
| /apple-touch-icon.png | 404 | text/html; charset=utf-8 | 17998 |
| /images/brand/og.png | 200 | image/png | 259095 |
| /opengraph-image | 404 | text/html; charset=utf-8 | 17998 |
| /shop/oren-mirror/opengraph-image | 404 | text/html; charset=utf-8 | 17998 |

Icon/manifest links in <head> (same on all routes): icon /icon.svg?icon.3vnf_6lj8s-i2.svg image/svg+xml any. No apple-touch-icon link, no manifest link. theme-color: #f5f3ef.


## 4. Weight

### 4.1 Transfer weight at 1440x900 (cache disabled, encoded bytes on the wire)

| Page / phase | Requests | Total bytes | HTML | JS (files) | CSS (files) | Images (files) | RSC prefetch fetches (count) |
|---|---|---|---|---|---|---|---|
| / initial | 31 | 384,771 | 10,768 | 152,822 (10) | 8,188 (1) | 84,050 (6) | 26,272 (10) |
| / fullscroll | 47 | 518,924 | 10,768 | 157,932 (12) | 8,188 (1) | 190,609 (12) | 48,756 (18) |
| /shop initial | 53 | 420,356 | 8,398 | 154,957 (11) | 8,188 (1) | 71,587 (11) | 74,555 (26) |
| /shop fullscroll | 59 | 435,301 | 8,398 | 157,932 (12) | 8,188 (1) | 73,244 (12) | 84,868 (30) |

Fonts (identical on both pages, all preloaded):

| File | Family | Bytes |
|---|---|---|
| /_next/static/media/83afe278b6a6bb3c-s.p.27fa3ydrbgk29.woff2 | Inter (variable 100-900, latin) | 48,560 |
| /_next/static/media/ab57efd000576a30-s.p.3fofz6dws3mg0.woff2 | Inter Tight (variable 100-900, latin) | 45,216 |
| /_next/static/media/fabcf92ba1ccea36-s.p.1w_qz2ahumqmz.woff2 | Bebas Neue 400 (latin) | 8,895 |
| **Total** | | 102,671 |

Top 5 images, / initial:

| URL | Format | Bytes |
|---|---|---|
| /_next/image?url=/images/home/hero.jpg&w=1920&q=75 | image/avif | 36,066 |
| /_next/image?url=/images/products/soren-dining-table/main.png&w=640&q=75 | image/avif | 15,165 |
| /_next/image?url=/images/products/alder-chair/main.png&w=640&q=75 | image/avif | 13,117 |
| /_next/image?url=/images/home/statement.png&w=750&q=75 | image/avif | 12,474 |
| /_next/image?url=/images/products/vale-bench/main.png&w=640&q=75 | image/avif | 6,228 |

Top 5 images, / fullscroll:

| URL | Format | Bytes |
|---|---|---|
| /_next/image?url=/images/home/hero.jpg&w=1920&q=75 | image/avif | 36,066 |
| /_next/image?url=/images/home/styled-spaces.jpg&w=1920&q=75 | image/avif | 34,493 |
| /_next/image?url=/images/materials/linen.png&w=640&q=75 | image/avif | 30,220 |
| /_next/image?url=/images/materials/steel.png&w=640&q=75 | image/avif | 17,916 |
| /_next/image?url=/images/materials/oak.png&w=640&q=75 | image/avif | 16,832 |

Top 5 images, /shop initial:

| URL | Format | Bytes |
|---|---|---|
| /_next/image?url=/images/products/brant-pedestal/main.jpg&w=384&q=75 | image/avif | 9,697 |
| /_next/image?url=/images/products/oren-mirror/main.jpg&w=384&q=75 | image/avif | 8,530 |
| /_next/image?url=/images/products/hald-open-shelf/main.jpg&w=384&q=75 | image/avif | 8,468 |
| /_next/image?url=/images/products/mira-console/main.jpg&w=384&q=75 | image/avif | 8,174 |
| /_next/image?url=/images/products/noma-tray/main.jpg&w=384&q=75 | image/avif | 7,928 |

Top 5 images, /shop fullscroll:

| URL | Format | Bytes |
|---|---|---|
| /_next/image?url=/images/products/brant-pedestal/main.jpg&w=384&q=75 | image/avif | 9,697 |
| /_next/image?url=/images/products/oren-mirror/main.jpg&w=384&q=75 | image/avif | 8,530 |
| /_next/image?url=/images/products/hald-open-shelf/main.jpg&w=384&q=75 | image/avif | 8,468 |
| /_next/image?url=/images/products/mira-console/main.jpg&w=384&q=75 | image/avif | 8,174 |
| /_next/image?url=/images/products/noma-tray/main.jpg&w=384&q=75 | image/avif | 7,928 |

JS files on / (initial):

| File | Bytes |
|---|---|
| /_next/static/chunks/2gvu8dyrhibpa.js | 72,345 |
| /_next/static/chunks/2dwdhs5nzdm-2.js | 45,482 |
| /_next/static/chunks/15t_1edlpyc1w.js | 11,150 |
| /_next/static/chunks/3xq1m5u174j6p.js | 9,416 |
| /_next/static/chunks/turbopack-3-ry682tkyiqk.js | 4,336 |
| /_next/static/chunks/0umf92h1sb77c.js | 3,910 |
| /_next/static/chunks/1ckvzn7sfprko.js | 2,431 |
| /_next/static/chunks/3f2_it-58wpmf.js | 1,408 |
| /_next/static/chunks/08bghg821xhm0.js | 1,275 |
| /_next/static/chunks/440u4d2k66sap.js | 1,069 |

### 4.2 Largest source images in `/home/user/Furniture/public/images`

| File | Bytes | Size | Dimensions |
|---|---|---|---|
| products/alder-chair/gallery-2.jpg | 1037852 | 1014 KiB | 1600x2172 |
| blog/living-with-fewer-things.jpg | 957224 | 935 KiB | 1638x2048 |
| lookbook/reflected-light.jpg | 872226 | 852 KiB | 1563x2048 |
| products/brant-pedestal/gallery-1.jpg | 747422 | 730 KiB | 1600x2000 |
| products/mira-console/gallery-4.jpg | 742510 | 726 KiB | 1600x2096 |
| products/vale-bench/gallery-3.jpg | 625407 | 611 KiB | 1600x2133 |
| products/soren-dining-table/gallery-1.jpg | 617969 | 604 KiB | 1600x2000 |
| blog/caring-for-solid-wood/inline-1.jpg | 617969 | 604 KiB | 1600x2000 (identical file to the one above) |
| products/lune-side-table/gallery-2.jpg | 540876 | 529 KiB | 1365x2048 |
| blog/soft-structure/inline-2.jpg | 540876 | 529 KiB | 1365x2048 (identical file to the one above) |

**Folder total: 36,767,990 bytes (36 MB) across 114 files** (100 jpg, 10 png, 3 webp, 1 svg). By subfolder: products 20,349,385 (63 files), blog 8,214,754 (24), lookbook 4,566,662 (10), materials 1,142,240 (3), home 751,090 (3), about 722,756 (3), contact 350,968 (1), not-found 275,339 (1), brand 261,859 (2), authors 112,509 (3), footer 20,428 (1). 16 distinct hashes appear more than once, covering 34 files.

## 5. Not measured / limitations

- **INP**: not measurable with Lighthouse navigation mode. TBT is the proxy. No field (CrUX/RUM) data exists for localhost.
- **Real network numbers**: everything runs on localhost, and mobile metrics are Lighthouse simulations. TTFB, CDN caching and image-optimizer cold-start latency on the real host are not represented. Images were already in the Next image cache (warm) during the runs.
- **404 Lighthouse run** needed a status-rewriting proxy, so its SEO and Agentic numbers are artifacts (see the top section).
- **Contrast over images**: axe could not decide (marked "incomplete") for 36 nodes on `/`, 24 on `/about`, 17 on `/contact` and 5 on the 404 page at 1440 px, mostly text placed over photos. These need a visual check.
- **Hover-only states** and the cart and menu dialogs were not exercised by axe. The tab-order check was limited to the first 15 stops on `/shop`.
- Lighthouse was run once per route and mode (plus 2 repeats for `/`, `/shop` and `/blog` on mobile). TBT varies by about 2 to 4x between runs.
