# Revamp audit (Phase 1)

Audited build: commit `52d7778`, tagged `source-baseline`. Next.js 16 production build served locally and driven in headless Chromium. Every route and interaction state was captured at 375, 390, 690 (foldable, Galaxy Z Fold class inner screen), 768, 1440 and 1920 px. A JPEG set at 390 and 1440 is in `docs/revamp/audit/`. The full PNG set can be regenerated at any time with `scripts/revamp/capture.mjs` against `source-baseline`.

This document describes the source as it stands. It deliberately names the source brand, so it is an internal working document and must not ship in the sold version (see DECISIONS.md, D-004).

## 1. Creative director

**Concept.** A small furniture workshop that sells "quiet" made-to-order pieces in solid oak, ash, walnut, powder-coated steel and natural linen. The story runs from restraint ("we sketch, we prototype, we reduce") to longevity ("furniture meant to stay").

**Mood.** Warm, hushed and editorial. It reads like a printed catalogue: off-white paper ground, near-black type, large photographs and generous empty space. Dark full-bleed photographs (hero, styled spaces, about, contact, 404) give the scroll a slow light-to-dark breathing rhythm.

**What makes it premium.**
- Restraint: one paper colour, one ink, one muted taupe accent, almost no UI chrome.
- Scale contrast: 96 px display type and a 1162 x 217 wordmark against 12 to 16 px labels.
- Photography carries everything: 94 unique realistic photographs across 9 page types.
- Motion is slow and physical: letter-by-letter blur-ins, 30 px fade-ups, a scroll-linked word fill and a slow product strip.
- Care in small things: a roll-up nav hover, a blurred veil plus a rising white label on card hover, and a lightbox.

**Weaknesses the revamp should beat.**
- Product imagery is off-brief. Several "main" product photos do not show the product: the pedestal shows a sofa room, and the side table shows a living room. Galleries mix unrelated rooms and workshop shots.
- Two photos carry visible photographer watermarks: `footer/newsletter.jpg` and `products/mira-console/gallery-1.jpg`, which is also `oren-mirror/gallery-4` and `blog/styling-an-entryway/inline-2`.
- 16 photos are reused across product galleries and journal articles.
- The type system is thin: one sans family does almost all the work.
- There is no cart, no loader, no route transition and no real 3D, so "premium" rests on photography and type alone.

## 2. Brand designer

| Item | Source |
| --- | --- |
| Name | ARLOW (with ® in the large wordmark) |
| Logo structure | **Wordmark only.** No symbol. The favicon is the letter "A" knocked out of a rounded white square (`app/icon.svg`), so it uses the wordmark's first letter, not a separate icon. |
| Header logo | "ARLOW" set live in Bebas Neue 24 px, uppercase, centred between the left and right nav groups (flex space-between). On phones it sits left at 24 px. |
| Footer logo | `public/images/brand/wordmark.svg`, outlined "ARLOW®" (1162 x 217 viewBox) filling the 1400 px frame. Fill #F5F3EF on the #1A1A1A footer. |
| Hero logo | "ARLOW®" as live display text: 96 px desktop, 72 px tablet, 56 px phone, with a blur-in. |
| Loader | None |
| Favicon / app icons | `app/icon.svg` only. There is no .ico, apple-touch-icon or manifest. |
| OG image | `public/images/brand/og.png` (2048 x 1075, carried over from the source) |
| Brand fonts | Bebas Neue for the logo; Inter for display and body; Inter Tight for labels; the platform Helvetica / Arial bold for the statement block |
| Voice | Calm, declarative, short sentences, with negation as style: "No seasonal excess. No artificial urgency." The tagline idea is "Quiet, handmade solid wood furniture". |

How the brand shows up: the wordmark three times per page (header, hero on home and contact, footer), "Collection 01/02/03" naming, the ® mark, and the copyright "@2026 ARLOW".

## 3. Art director: image inventory

**Floor for the new site: 94 unique realistic photographs.** The source has 114 image files in `public/images`: 112 raster photographs plus 2 brand files (`brand/wordmark.svg` and `brand/og.png`). The 112 photographs contain 94 unique images, because 16 images are reused (exact duplicates by hash). Two more pairs are visual duplicates saved as separate files: `lookbook/hallway-mirror-and-console` matches `blog/styling-an-entryway/inline-1`, and `lookbook/marking-out` matches `blog/why-we-make-slowly/inline-1`.

**Rendered check.** `scripts/revamp/image-inventory.mjs` loaded all 24 routes (7 pages, 9 products, 8 articles) at 1440. Every one of the 112 photo files renders somewhere: 256 placements in total, including the footer image on every page and the duplicated gallery-strip frames. 41 placements have empty alt text (journal thumbnails, author portraits, the 404 background); those are decorative or labelled nearby. Raw output: `docs/revamp/audit/image-inventory.json`.

**House style.** Natural daylight interiors and studio product shots on warm neutral grounds. Oak, walnut and teak, cream boucle and linen, black steel, travertine and marble. Most shots are eye-level or three-quarter, with soft shadows and sharp focus. The set is not consistent: it mixes stock-like bright real-estate interiors with moody, cinematic dark shots and some 3D renders (the home statement stool, the materials cards and the vale bench main).

**People.** People appear in 17 slots (counting each placement, including reused photos):

| People type | Slots |
| --- | --- |
| Portraits | 3 author portraits |
| Single person | Contact hero (man in a suit with a phone); footer (man seated on a sofa) |
| Two people | About workshop (two makers in masks) |
| Silhouette | 404 (silhouette of a woman in fog) |
| Hands and makers (10) | Journal "why we make slowly" thumbnail and inline 1; journal "making" thumbnail and inline 2; `lookbook/marking-out` and `lookbook/by-hand`; `noma-tray` galleries 2 and 4; `hald-open-shelf` galleries 4 and 6 (a smiling maker) |

### 3.1 Slot list (every placement on the site)

The complete per-slot table (113 slots) is in `docs/revamp/PLAN.md`, section 6. It covers section, purpose, aspect ratio, rendered size, subject, people and text-or-logo flags. Summary:

| Area | Slots | Notes |
| --- | --- | --- |
| Home | 6 own + 3 product cards | Hero 16:9 full-bleed dark; collection cards are the product main shots; statement 3:4; 3 materials 453:547; styled spaces full-bleed |
| Shop grid | 9 | Product main shots, 335 x 460 cards, cover crop |
| Product pages | 9 main + 54 gallery | Main 570:600 rounded; gallery strip 373 x 450 x 6 per product |
| About | 3 | Workshop 1400:845, bench 1400:724, "not fast" full-bleed |
| Contact | 1 | Full-bleed portrait-heavy hero |
| 404 | 1 | Full-bleed atmospheric |
| Lookbook | 10 | 335 x 460 grid plus 626:860 lightbox |
| Journal | 8 thumbnails + 16 inline | Thumbnails 510:340; inline 800 wide at natural ratio |
| Authors | 3 | 100 x 100 portraits |
| Footer | 1 | 570:350, person on a sofa |
| Social | 1 | OG card 1200:630 (contains brand and text) |

## 4. UI designer

**Grid and frame.**
- Content sits in a centred 1440 px frame with 20 px side gutters (1400 px live width).
- Phones use 10 px gutters on most pages and 20 px on shop and product pages.
- The product grids use CSS grid `repeat(auto-fill, minmax(300px, 1fr))` with a 20 px gap. That gives 4 columns at 1440, 3 at 1000 to 1280, 2 at 768 and 1 on phones.
- Breakpoints: phone below 810, tablet 810 to 1199, desktop 1200 and up.

**Spacing scale (observed).** 2, 8, 10, 12, 16, 20, 30, 32, 40, 46, 56, 60, 80, 120 and 160 px. Section rhythm: 40 px above rules, 56 px from a rule to a heading, 32 px from a heading to a grid, 80 px from the last content to the footer, and 120 to 160 px around the product gallery strip.

**Type roles (9 roles, 4 families).**

| Role | Family | Size (phone / tablet / desktop) | Weight | Line height / tracking |
| --- | --- | --- | --- | --- |
| Display (H1, hero wordmark) | Inter | 56 / 72 / 96 | 400 | 1.0 / -0.04em |
| Section heading | Inter | 36 / 45 / 56 | 300 | 1.2 / -0.04em |
| Subsection (newsletter, price) | Inter | 32 | 300 | 1.2 / normal |
| Lead (about, author, journal titles) | Inter | 20 to 24 | 400 | 1.4 / -0.02em |
| Body | Inter | 16 | 400 | 1.3 / -0.04em |
| Copy (product details, nav) | Inter | 14 | 400 to 700 | 1.2 |
| Label (card titles, CTAs) | Inter Tight | 16, uppercase | 500 | 1.2 |
| Small (meta, View, copyright) | Inter Tight | 12 | 400 | 1.2 / -0.04em |
| Statement | Helvetica / Arial | 32 / 40 / 56, uppercase | 600 | 1.1 to 1.2 / -0.04em |
| Logo | Bebas Neue | 24 | 400 | uppercase |

Also: article H2 at 28 / 32 / 40 (300) and the 404 numerals at 186 / 232 / 290.

**Colour roles.**

| Role | Value |
| --- | --- |
| Paper | #F5F3EF |
| Ink | #1A1A1A |
| Muted ink | Ink at 70% |
| Rules | Ink at 50% (section rules), 70% (header line) |
| Surface (card labels) | #FFFFFF |
| Accent (buttons) | #A89F94 |
| Footer | #1A1A1A |
| On-dark text | #F5F3EF, and at 70% |
| Filter chips | Inactive rgba(187,187,187,.15) with #888 text; active #222 with white text |
| Image overlays | Ink at 50% (home, about) and 70% (contact, 404) |

There is a single light theme and no dark mode.

**Component and card inventory.**

| Component | States present |
| --- | --- |
| Header (desktop bar, phone bar) | Default; transparent over dark heroes that turns solid past the hero; nav hover roll; aria-current |
| Phone menu panel | Closed, open, Escape to close, close on navigation |
| Cart panel (phone) | Closed, open (empty state) |
| MediaCard (product, lookbook, gallery strip) | Default; hover (blur veil plus rising label); focus-visible; phone (label always shown) |
| MediaCard (material, related article) | Static label with title and description |
| Product grid, collection grid, related grids | Reveal on scroll; 3-up becomes 2-up on tablet (third hidden) |
| SplitHero (home, contact) | Phone and desktop layouts |
| PageHeading | Blur-in title, intro, rule |
| ProductDetails / ProductTitle / Availability CTA | Static; CTA hover |
| ProductGallery strip | Marquee; pause on hover; click opens lightbox; reduced motion makes it a static scroller |
| Lightbox | Open, arrow keys, Escape, click to close |
| Lookbook filter chips | Default, hover, active (aria-pressed) |
| ArticleRow (journal index) | Default, hover (image scale 1.02); different layouts on phone, tablet and desktop |
| ArticleBody | Paragraph, H2, H3, quote, list, image |
| Newsletter form | Idle, sending, error, done (live region) |
| ArrowLink | Text and button variants; arrow nudge on hover |
| Footer | Phone, tablet and desktop layouts |
| 404 page | Phone and desktop layouts |

**Not present:** loading skeletons, an empty state for lookbook filters (every filter has items), success or error pages, a cart flow.

## 5. UX designer

| Page | Purpose | Primary call to action |
| --- | --- | --- |
| Home | Brand story and first collection | "Shop collection", "Explore collection", "View lookbook" |
| Shop | Browse all 9 pieces | Card to product |
| Product | Persuade and enquire | "Contact for availability" (mailto) |
| About | Studio philosophy | None (footer only) |
| Lookbook | Inspiration by room | Filter, then lightbox |
| Journal and article | Depth and credibility | "Read more", related articles |
| Contact | Enquiries | Email link |
| 404 | Recovery | Return home, explore collection |

**Journey.** Home leads to Collection, which leads to a product page and then an enquiry. Lookbook and Journal support with lifestyle proof. Section order on home: dark hero, collection, statement, materials, dark "styled spaces", then footer. The order alternates proof (products) and belief (statement, materials).

**Weak points.**
- No pricing or availability logic beyond mailto.
- The cart is decorative and exists only on phones.
- The About page has no call to action.
- The journal index has no category filter.
- Related products are the same three on every product page.

The revamp may strengthen CTAs: add a CTA on About, make related products relevant, and consider an enquiry form on product pages.

## 6. Motion designer

| Effect | Where | Trigger | Duration and easing | Choreography |
| --- | --- | --- | --- | --- |
| Letter blur-in | Every H1 and section heading, the hero wordmark, "Contact Us" | IntersectionObserver (once, rootMargin -10% bottom) | 0.7 s per glyph, `cubic-bezier(.44,0,.56,1)`; from opacity 0, blur 10 px, y 10 px | 28 ms stagger per character, left to right |
| Fade-up reveal | Shop, lookbook and journal cards; related articles; home collection copy, button, cards, materials and styled-spaces copy | IntersectionObserver threshold 0.5, once | 0.6 s, same easing | 30 px rise (button 15 px, link 5 px); no stagger, each item independent |
| Scroll-linked word fill | Home statement | Scroll position (rAF) | Per word, 0.3 s colour transition | Words go from 10% to 100% ink between 90% viewport entry and 35% exit |
| Card hover | Product, lookbook and strip cards (fine pointer, 810+) | Hover / focus-visible | 0.5 s | Veil (ink 20% plus 4 px backdrop blur) fades in while a white label slides up from below the card |
| Nav roll | Header links | Hover / focus | 0.5 s | Label slides up 100% to reveal a duplicate in full ink |
| Header theme | Home, contact | Scroll past hero | 0.3 s colour transition | Transparent with light text turns to paper with ink |
| Product gallery strip | Product pages | Always on | 60 s linear loop | Duplicated track translates -50%; pauses on hover |
| Lightbox | Lookbook, gallery strip | Click | 0.3 s fade-in | Arrow keys step, Escape closes, body scroll locked |
| Filter chips | Lookbook | Click | 0.3 s colour | Grid re-renders and new items fade up |
| Journal row hover | Journal index | Hover | 0.7 s | Image scales 1.02 |
| Arrow nudge | ArrowLink | Hover | 0.3 s | Arrow moves 2 px up and right |
| Footer link | Footer nav | Hover | 0.3 s | Opacity 60% |
| Menu and cart panels | Phone header | Click | Instant | Header turns dark and the panel expands |

**Not present:** smooth scroll (native scrolling is used), route or page transitions, a loader, a logo animation beyond the blur-in, a custom cursor, counters and 3D. Reduced motion disables blur-ins, reveals, the word fill (fully inked) and the strip (becomes a static scroller), and shortens transitions to about 0.

## 7. Creative technologist

- No animation library: all motion is CSS keyframes and transitions, driven by small client components (`BlurText`, `Reveal`, `ScrollRevealText`, `ProductGallery`, `Lightbox`, `SiteHeader`) using IntersectionObserver, scroll listeners with requestAnimationFrame, and React state.
- No WebGL, canvas, shaders or 3D models. The "3D look" in some photos is rendered imagery, not live 3D.
- `ProductGallery` duplicates the item list for a seamless loop. The duplicates are aria-hidden.
- Fragile:
  - `BlurText` splits text into per-character spans with an `aria-label`, so long headings create many nodes.
  - `ScrollRevealText` sets state per scroll frame.
  - The 1440 px frame relies on a `.frame` utility being applied by hand to each section.
  - The `SplitHero` phone top offset uses a magic number: `calc(100svh - 797px)`.
  - Tablet hides the third card of 3-up grids with `tablet:max-desktop:hidden`.

## 8. Front-end developer

- **Stack:** Next.js 16.4.2 (App Router, Turbopack build), React 19.3, TypeScript 6, Tailwind CSS v4 (CSS-first `@theme` tokens), and next/font/google (Inter, Inter Tight, Bebas Neue, fetched at build time and self-hosted by Next).
- **Dev dependencies:** ESLint 9 with eslint-config-next, and Playwright (added in Stage A for capture scripts).
- **Structure:**
  - `app/(site)/*` holds the pages inside the header and footer shell.
  - `app/not-found.tsx` is the bare 404 page.
  - `app/api/newsletter` is a POST route that forwards to `NEWSLETTER_WEBHOOK_URL` or replies honestly that sign-up is not connected.
  - `components/{layout,ui,shop,home,lookbook,blog}`.
  - `data/*.ts` holds typed content: 9 products, 8 articles, 10 lookbook entries, navigation and materials.
- **Security:** `npm audit` reports a moderate advisory set for next 16.0.0 to 16.4.4, fixed in 16.4.5 and later. It is patched to 16.4.6 after the baseline tag (DECISIONS.md, D-003).
- **Dead code and leftovers:**
  - `/materials` exists only as a redirect.
  - `README.md` describes the source fidelity work.
  - Comments in `globals.css` and `SiteHeader` name the source.
  - `public/images/brand/og.png` is the source's own share card.
- **Content is fully data-driven,** so the brand swap is mostly data files, tokens and image files.

## 9. Performance, accessibility and SEO

Measured by the performance agent against the local production build. Lighthouse figures are simulated mobile and desktop throttling on localhost, so treat them as relative, not field data. INP cannot be measured by a Lighthouse navigation; TBT is the proxy. Full tables, per-route failing audits, tab order, heading outlines and tag tables are in `docs/revamp/audit/perf-report.md`.

**Scores (Lighthouse 13.8, localhost, simulated throttling).**

| Route | Mobile P / A / BP / SEO | Mobile LCP / TBT | Desktop P / A / BP / SEO | Desktop LCP |
| --- | --- | --- | --- | --- |
| / | 96 / 96 / 100 / 100 | 0.8 s / 240 ms | 100 / 96 / 100 / 100 | 0.2 s |
| /shop | 98 / 96 / 100 / 100 | 2.4 s / 60 ms | 100 / 96 / 100 / 100 | 0.6 s |
| /shop/oren-mirror | 100 / 93 / 100 / 100 | 1.3 s / 90 ms | 100 / 93 / 100 / 100 | 0.3 s |
| /about | 99 / 96 / 100 / 100 | 2.2 s / 60 ms | 100 / 96 / 100 / 100 | 0.6 s |
| /lookbook | 99 / 96 / 100 / 100 | 2.1 s / 80 ms | 100 / 96 / 100 / 100 | 0.5 s |
| /blog | 95 / 96 / 100 / 100 | 2.2 s / 220 ms | 100 / 96 / 100 / 100 | 0.6 s |
| /blog/on-quiet-forms | 99 / 96 / 100 / 100 | 0.8 s / 90 ms | 100 / 96 / 100 / 100 | 0.5 s |
| /contact | 100 / 96 / 100 / 100 | 0.8 s / 70 ms | 100 / 96 / 100 / 100 | 0.2 s |
| 404 (status rewritten to 200 so Lighthouse runs) | 99 / 100 / 100 / 58* | 0.8 s / 100 ms | 100 / 100 / 100 / 58* | 0.2 s |

CLS is 0 on every route. TBT is noisy: repeat runs of `/` gave 240, 50 and 60 ms. *The 404's SEO score is an artefact of the proxy setup; its `noindex` is correct.

**Performance problems.**
- **Image-led pages sit close to the 2.5 s line:** mobile LCP is 2.1 to 2.4 s. No LCP image has `fetchpriority="high"`, and the LCP image on `/lookbook` is lazy-loaded.
- **Cards hold LCP back:** the fade-up reveal on cards delays desktop LCP by about 0.8 s after the image has loaded.
- **Every route** carries 27 to 29 KiB of unused JS, 14 KiB of legacy polyfills and one render-blocking 8 KB CSS file.
- **Prefetching:** `/shop` prefetches every visible link (26 requests, 75 KB).
- **Fonts and images:** fonts total 103 KB in 3 files. Served images are AVIF; the largest is the home hero at 36 KB. The source folder is 36.8 MB in 114 files, 34 of them byte-identical copies.

**Accessibility (axe at 1440 and 390).**

| Problem | Where | Measured |
| --- | --- | --- |
| Contrast fail | Every route except 404: "Join" | 2.35:1 |
| Contrast fail | Taupe buttons | 2.6:1 |
| Contrast fail | Lookbook chips | 2.97:1 |
| Contrast fail | Unfilled statement words | 1.22:1 |
| `aria-hidden-focus` | Duplicated gallery-strip buttons | 6 nodes |
| `label-content-name-mismatch` | Lookbook and strip tiles, phone width | 11 nodes |

What passes: a visible 2 px focus ring on the first 15 tab stops, one h1 per route with no skipped levels, alt text present or correctly empty, and reduced motion showing all content.

**SEO.**
- No canonical, no `og:url`, no sitemap.xml, no robots.txt, no structured data.
- No manifest, apple-touch-icon or favicon.ico.
- `/shop`, `/about`, `/lookbook`, `/blog` and `/contact` reuse the site-wide OG title and description.
- In this local build, the OG image URLs point at `http://localhost:3000` because no site URL was set. On Vercel the production domain is used, which was fixed earlier.
- Fine: titles, descriptions, `lang="en"`, and the 404's status and `noindex`.

**What the revamp must beat:** fix all of the above. Contrast is the main gap. The new site must reach Lighthouse 90+ and LCP under 2.5 s with its final, heavier imagery. It must also render the LCP image eagerly with `fetchpriority="high"` and never put it behind a reveal.

## 10. Quality bar (the new site must match or beat every line)

1. **Realistic photographs:** at least 94 unique, filling at least 113 slots with no reuse (target 113 unique). That covers 9 product mains and 54 product gallery images (6 per product, each actually showing that product or its making), 10 lookbook, 24 journal (8 thumbnails and 16 inline), 3 author portraits, plus home hero, statement, 3 materials, styled spaces, about 3, contact 1, 404 1, footer 1 and the OG card.
2. **People in at least 17 slots,** at the same or higher realism, all fictional AI people: at least 3 portraits, 2 single-person lifestyle shots, 1 two-person workshop scene, 1 atmospheric figure and 10 hands or maker shots.
3. **Type roles:** at least 10 distinct roles (display, section, subsection, lead, body, copy, label, small, statement, logo, plus article H2 and numerals), with display to text contrast at least 6:1 in size (96 vs 16 px). There are 3 to 4 faces and none is Inter by default.
4. **Effects, all present and re-targeted:** letter blur-in, fade-up reveal, scroll word fill, card veil plus label hover, nav roll, header theme switch, gallery strip loop with pause, lightbox with keyboard, filter with re-reveal, journal hover scale, arrow nudge, footer link hover, phone menu and cart panels, and reduced-motion variants for each.
5. **Layouts:** phone, tablet and desktop each designed separately; a 1440 px frame (or a new deliberate max width) with full-bleed photographic sections; no horizontal overflow at 320 to 2560 px.
6. **Components:** every component in the section 4 inventory exists, with at least the states listed, plus loading and empty states the source lacks.
7. **Brand:** wordmark-only logo structure (the favicon uses the wordmark's first letter); a full favicon set (svg, ico, 16, 32, 180, 192, 512 maskable) and manifest, which the source lacks.
8. **Accessibility:** zero axe violations (the source has 4 rule types failing), AA contrast everywhere including buttons, chips and scroll-filled text, visible focus on every control, reduced motion that still looks finished.
9. **Performance (with final images):** Lighthouse 90+ in all four categories on mobile and desktop, LCP under 2.5 s, CLS under 0.1, TBT under 200 ms, hero images under 250 KB.
10. **SEO:** unique titles and descriptions, canonical URLs, OG and Twitter images on the new brand, sitemap.xml, robots.txt, and structured data (Organization, Product, Article, BreadcrumbList), all of which the source lacks or only partly has.
11. **Zero traces** of the source name, copy, file names, alt text, comments, domains or images.

## 11. Feeling profile (measured)

Measured on the untouched source (`source-baseline`) served at `localhost:3001`, with `scripts/revamp/feeling-profile.mjs` (Playwright plus sharp). Raw output for 9 routes at 390 and 1440 px is in `docs/revamp/audit/feeling-profile.json`. Routes: `/`, `/shop`, `/shop/oren-mirror`, `/about`, `/lookbook`, `/blog`, `/blog/on-quiet-forms`, `/contact`, `/does-not-exist`. Every page was scrolled once to trigger reveals, then captured full page at 1x.

**Method.** Bands are the top-level children of `main`, plus header and footer (layers stacked in one place, such as image plus overlay plus text, count as one band; a header overlaid on a hero is not counted). L* is CIELAB lightness. "Ground" tone is the CSS background of flat bands, and the mean L* of the rendered screenshot region for full-bleed photo bands and the transparent header. Areas are pixel-grid unions, so overlaps count once. "Content routes" below means the seven routes other than `/contact` and the 404, which are full-bleed dark by design. Product image classes in 4 are eyeballed, not computed.

### 11.1 Light and dark rhythm

| Band | L* (rendered) | Where | Share of page height |
| --- | --- | --- | --- |
| Paper ground `#F5F3EF` | 95.9 (a* 0, b* +2.1) | every text and card band | see below |
| Footer ground `#1A1A1A` | 9.3 | every page | 11 to 26% at 390, 15 to 31% at 1440 |
| Home hero photo | 16 to 17 | home | 12% (390), 17% (1440) |
| Home styled spaces photo | 28 to 33 | home | 12% (390), 17% (1440) |
| About statement photo | 18 to 20 | about | 28% (390), 23% (1440) |
| Contact and 404 | 23 to 26 | whole page dark photo | 100% |
| Header | 92 to 94 on light pages, 25 to 37 over dark heroes | all | 1 to 3% |

Light ground versus dark, by band height, page-height weighted over the 7 content routes: **1440: 67% light, 31% dark. 390: 77% light, 22% dark.** Per route the light share runs 49 to 82% at 1440 (home 49, about 55, product 62, shop and lookbook 69 to 70, article 80, blog 82) and 44 to 87% at 390. Every page ends on the dark footer. Dark bands are always full-bleed photographs or the footer, never flat dark panels inside the content. The rhythm is a long light read, a dark full-bleed photographic break, then the dark footer. Counting photo content inside light bands as dark would push the light share down (about 8% on about at 1440), so the ground reading is the fair one for a design that changes the photos.

### 11.2 Cards

- Card-like elements are framed images (MediaCard, article thumbnails, product main image): 0 to 11 per page, mean 6.
- Share of page area they cover (card frames, full-bleed excluded): 1440: home 22%, shop 41%, product 41%, about 4%, lookbook 45%, blog 25%, article 30%, contact 8%. 390: up to 73% (shop 72%, lookbook 73%) because single-column cards fill the width.
- Shape family: small-radius rectangle. Radii in use: 8px on cards and buttons (136 elements), 4px on label chips and filter chips (104), 16px on the product main image only (2). No pills, circles or sharp-versus-round mixing inside one component.
- `box-shadow` on any element: **0** on all 18 runs. Card borders: **0**. Hover uses a blur veil plus a rising white label instead.
- Shop and lookbook cards (10 to 11 per page) nearly all carry a label chip.

### 11.3 Photo versus graphic

- Raster photographs cover **25 to 66%** of page area at 1440 (mean 52%) and 36 to 73% at 390 (mean 63%). 404 is 100%.
- SVG area is the wordmark and small UI icons only: 5 to 9% on long pages, 15% on the short contact page. No illustration, no pattern, no gradient, no 3D render, no iconography used as imagery.
- Photographic share of all image area: **100%**, and 100% realistic. The rest of the page is flat paper or flat ink ground.

### 11.4 How products are shown (63 images in `public/images/products`, eyeballed)

| Class | Count | Share | Notes |
| --- | --- | --- | --- |
| In-room (product in a styled interior) | 42 | 67% | Most of every gallery; sofa and dining rooms dominate |
| Studio (isolated on plain wall or seamless) | 7 | 11% | Alder chair (3), oren mirror (2), vale bench (2) |
| Detail and making (crop, hands, tools, workshop) | 14 | 22% | Hald, mira, noma, soren, oren, alder, vale |

Main images (9): 6 in-room, 2 detail, 1 studio. Brant pedestal and lune side table galleries show rooms where the named product is absent or unreadable, and the mira console set is mostly mirror close-ups. So the source "reads" as lifestyle-led, but the product is often not the subject.

### 11.5 Density and white space on the first screen

| Viewport | Image | Text | Empty ground | Note |
| --- | --- | --- | --- | --- |
| 1440 x 900, mean | 57% | 10% | 37% | Home, contact and 404 are 100% image (hero). Other routes: image 11 to 61%, text 4 to 19%, empty 33 to 73% |
| 390 x 844, mean | 57% | 20% | 31% | Hero routes 100% image. Other routes: image 8 to 49%, text 7 to 38%, empty 36 to 58% |

Text never exceeds 19% of a desktop first screen and 38% of a phone one. Text is measured as line boxes, so it is an upper bound on ink.

### 11.6 Headings and type

- Display face: **Inter** (weight 400) at 96 px desktop, 56 px phone, tracking -0.04em, no uppercase. It is the same family as body text, so the hierarchy comes from size (6:1 against 16 px body), not from face or weight. H2 section headings are Inter 300 at 56/36 px; subsection H2 is 300 at 32 px; lead H2 is 400 at 24 px; card and label H2 is 500 at 16 px.
- Supporting faces: Inter Tight 500 at 16 px uppercase and 400 at 12 px for labels and meta; Helvetica Neue 600 uppercase at 56 px for the statement band; Bebas Neue 24 px for the header wordmark only.
- Weight by characters on 1440 pages: 400 is 82%, 500 is 9%, 300 is 5%, 700 is 2%, 600 is 1%. Weights of 600 and above total 3.8%. Nothing is bold at display size.
- Heading weight class: 300 to 400 for H1 to H3, 500 only for 16 px labels.

### 11.7 Accent

- Accent `#A89F94` (L* 65.9, a* 1.3, b* 6.9, a muted warm taupe) is used as a **background colour only**, on three controls: the "Explore Collection" hero button on home, the "Join" newsletter button in the footer (on every page), and "Contact for Availability" on the product page. Zero uses as text, border, icon fill or stroke.
- Elements per page: 0 to 2. Area share: 0.2 to 0.7% of the page at 1440 (max 0.66%), 0.7 to 2.6% at 390 (max 2.56%, on the short contact page).
- Cream or white label text on it measures 2.35:1 and 2.61:1, both below AA. This is carried to section 9 and the quality bar, not a feeling target.

### 11.8 Mood

**Quiet, warm, editorial.** A printed-catalogue feel: paper ground, near-black type, large realistic photographs, nothing glossy, no shadows or effects chrome, and the dark bands arrive as full-bleed photographs rather than panels.

### 11.9 Feeling profile scorecard

Score each new direction on every row against its own built output at 390 and 1440 (content routes unless stated). A direction passes a row when its measured value sits inside the band. Re-run `scripts/revamp/feeling-profile.mjs` against the new site for rows 1 to 12 and 14; rows 13 and 15 are judged by eye.

| # | Dimension | Source value | Allowed band for a new design |
| --- | --- | --- | --- |
| 1 | Light ground share of page height (by ground, per content route) | 1440: 49 to 82% (mean 67). 390: 44 to 87% (mean 77) | 45 to 88% per route, mean 60 to 80% |
| 2 | Dark share of page height | 1440: 17 to 49%, mean 31. 390: 13 to 54%, mean 22 | 12 to 40% mean; every page ends on a dark band; dark bands are full-bleed photo or footer, not flat panels inside content |
| 3 | Light ground lightness | L* 95.9, warm (a* 0, b* +2.1) | L* 90 to 98, b* +1 to +8 (warm off-white, not pure white, not cool) |
| 4 | Dark ground and dark photo bands | Footer L* 9.3; photo bands L* 16 to 33 | Footer L* 5 to 20; dark photo bands mean L* 10 to 40; no mid-tone (L* 40 to 80) flat ground bands |
| 5 | Card shape and radius | Rounded rectangles, radii 4, 8, 16 px; no pills | Rectangle or rounded rectangle; radius 0 to 12 px on cards, buttons and chips; no pill or circle containers |
| 6 | Box-shadow and card borders | 0 shadows, 0 borders | 0 box-shadows on any element; borders only 1px hairlines |
| 7 | Card area share of page (1440) | Home 22%, shop 41%, product 41%, article 30%, blog 25%, lookbook 45%, about 4%, contact 8% | 50% or less on any route; 30% or less on home, about, contact and blog |
| 8 | Raster photo share of page area (1440) | 25 to 66% (mean 52) | 25 to 70% per content route, mean 40 to 62% |
| 9 | Photographic share of image area; graphic content | 100% realistic photography; SVG only wordmark and UI icons | 100% realistic photography; zero illustration, 3D render, mockup or pattern imagery; SVG 10% or less of page area on pages over 2400 px tall |
| 10 | Product shots (sample of the 9 products, main plus 6 gallery) | In-room 67%, studio 11%, detail and making 22%; at least 2 of 9 mains do not show the named product | In-room 55 to 75%, studio 5 to 20%, detail and making 15 to 30%; 100% of mains show the named product |
| 11 | First screen density, 1440 x 900 (non-hero routes) | Image 11 to 61%, text 4 to 19%, empty ground 33 to 73% | Text 20% or less; empty ground 30% or more; image 10 to 65%; hero routes may be 100% image |
| 12 | First screen density, 390 x 844 (non-hero routes) | Image 8 to 49%, text 7 to 38%, empty ground 36 to 58% | Text 40% or less; empty ground 30% or more; image 8 to 55% |
| 13 | Heading weight and display role | H1 Inter 400 at 96/56 px, H2 300, labels 500; display face equals body face | H1 to H3 weight 300 to 400; 500 only for 16 px labels; weights 600 and above 5% or less of characters; H1 80 to 120 px desktop and 44 to 64 px phone; display to body size at least 6:1; display face may differ from body but must not be Inter by default |
| 14 | Accent | One muted warm taupe, L* 66, chroma 7; background only on 3 controls; 0.2 to 0.7% of page area at 1440, max 2.6% at 390 | One accent, L* 55 to 75, chroma 12 or less; fill on buttons only (no text, borders or icons); area under 1% at 1440 and under 3% at 390; label text on it at least 4.5:1 (source fails at 2.35:1) |
| 15 | Mood in three words | Quiet, warm, editorial | At least 2 of "quiet", "warm", "editorial" in the reviewer's own three words, and none of loud, glossy, playful, techy |
