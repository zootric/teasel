# Teasel brand

Direction: Umber (DIRECTION.md). Board: `docs/revamp/brand-board.png` (source `docs/revamp/brand/board.html`). Tagline (working, from NAMES.md): Made slowly, to stay.

## 1. Name

Teasel. Written `teasel` in the logo and Teasel in running prose. A teasel is the spiky seed head once used to raise the nap on cloth: a small, honest, hand-worked object, which suits a studio that makes each piece to order.

## 2. Logo

Wordmark only. No icon, no symbol, no container. The favicon is the wordmark's first letter, taken from the same outlines.

### Construction

| Item | Value |
| --- | --- |
| Face | Fraunces, variable, instanced at wght 400, SOFT 100, opsz 144, WONK 0 |
| Source | https://github.com/google/fonts/tree/main/ofl/fraunces (file `Fraunces[SOFT,WONK,opsz,wght].ttf`) |
| Licence | SIL Open Font License 1.1, copy at `docs/revamp/brand/source/OFL-Fraunces.txt`. Outlining a wordmark from an OFL font is permitted; the face itself is not resold. |
| Method | fonttools `instancer`, then glyph outlines drawn to SVG paths (`docs/revamp/brand/source/inst.py`, `build.py`, `gen.py`). No live text in any file. |
| Glyph set | t, e, a, s (the font's contextual alternate `s.alt`, with the small lower-left spur, which is what a browser shows by default), e, l |
| Units | 2000 per em. x-height is 964 units. The artwork is 4160 by 1494 units (ratio 2.78 to 1) |
| Tracking | -40 units (-0.02em) between every pair, then the hand kerns below |

### Case: lowercase

Chosen on purpose. Lowercase Fraunces is where the face is warmest: the soft optical axis rounds the serifs and the ascender on `l` and the flag on `t` give the word a skyline that capitals would flatten. All caps would read as a furniture catalogue and a high-end shop at once, which is the opposite of a workshop. The word is six letters with only two ascenders, so a lowercase setting is also compact. The favicon `t` is the most distinctive letter in the word (flagged, hooked foot), so it carries as a standalone mark.

### Hand kerning

Values are added to the -40 unit tracking, in font units (2000 per em), and checked at 900, 140 and 70 px wide.

| Pair | Kern (units) | Total with tracking | Why |
| --- | --- | --- | --- |
| te | -20 | -60 | Crossbar arm was holding the e away; closes up once the arm is trimmed |
| ea | -4 | -44 | Round to round already sits tight; almost untouched |
| as | -24 | -64 | Stem to curve was the widest gap in the word; tightened so the rhythm evens out |
| se | -8 | -48 | Curve to curve, a small trim |
| el | +8 | -32 | The e meets a straight stem, which needs a little air to avoid a dark knot |

Resulting glyph origins (units): t 0, e 517, a 1340, s 2171, e 2884, l 3719.

### One custom detail

The right arm of the `t` crossbar is shortened by 40 units (about 7 percent of its length, 2 percent of the letter). The terminal keeps its full round shape; only the flat run is shortened. Reason: in the stock letter the arm reaches over the shoulder of the `e` and makes the first gap look wider than it is. Trimming it lets `te` sit as tightly as the other pairs without the crossbar touching, and the `t` still matches the favicon exactly because the same outline is used.

### Lockups

| Lockup | Decision |
| --- | --- |
| Horizontal wordmark | The logo. Files below. |
| Stacked | Not made. The wordmark is one word on one line, so there is nothing to stack, and a stacked mark would need either an icon (not allowed) or a tagline (copy, not logo). The tagline is set in Fraunces italic beside or under the wordmark in layouts, never fixed into a lockup. |
| Wordmark letter | The `t`, on a walnut tile, for favicon, app icon, avatars and anywhere the wordmark would fall under 56 px wide. |

### Clear space

One x-height (964 units, the height of the `e`) on every side, measured from the ink edge. Nothing enters that zone: no text, edge of the page, image edge or other logo. On the header bar the wordmark is allowed to sit nearer the page edge than the clear space but not nearer than half an x-height.

### Minimum size

| Use | Minimum |
| --- | --- |
| Screen | 56 px wide (x-height 13 px) |
| Print | 16 mm wide (x-height 3.7 mm) |
| Below the minimum | Use the `t` tile |

### Colour versions

| Version | Colour | Ground | File |
| --- | --- | --- | --- |
| Primary | Walnut black `#2A1F17` | Oatmeal `#EAE3D7`, raised mat `#E1D8C9`, white photography | `teasel-wordmark.svg` |
| On dark | Linen `#F4EDE0` | Walnut `#3A2A1F`, shaded part of a photograph | `teasel-wordmark-on-dark.svg` |
| Mono black | `#000000` | One colour print, stamps, fax and engraving | `teasel-wordmark-mono-black.svg` |
| Mono white | `#FFFFFF` | One colour on dark or photographs | `teasel-wordmark-mono-white.svg` |

Contrast (WCAG): walnut black on oatmeal 12.6 to 1, walnut black on mat 11.4 to 1, linen on walnut 11.8 to 1.

### Files

All in `public/brand/`. Each SVG has a tight viewBox with no padding; add the clear space in layout, not in the file.

| File | Notes |
| --- | --- |
| `teasel-wordmark.svg`, `-on-dark.svg`, `-mono-black.svg`, `-mono-white.svg` | Outlined paths |
| Same names as `.png`, `@2x.png`, `@4x.png` | 500, 1000 and 2000 px wide, transparent background |
| `teasel-wordmark-parts.svg` | The same artwork as six separate paths `g1` to `g6` (one per letter, `fill="currentColor"`), for the header reveal. Do not use it as a normal logo file. |
| `favicon/icon-walnut.svg`, `icon-oatmeal.svg`, `icon-maskable.svg` and PNGs | Brand copies of the icon set |

### Do and do not

Do:
- Use the supplied files. Never retype the word.
- Put the wordmark on oatmeal, mat or walnut, or on the shaded side of a photograph.
- Keep it the same colour as the text beside it, or in one of the four versions.
- Scale it proportionally.

Do not:
- Set it in Fraunces live text or any other face. The outlines carry the kerning and the trimmed `t`.
- Capitalise it, add an icon, a dot, an underline, a tagline fixed to it or a container.
- Use fired clay for it. Clay is the accent for buttons and the active filter only.
- Add shadow, outline, gradient, glow, blur (other than the reveal) or texture.
- Place it over a busy or bright part of a photograph, or on any ground under 4.5 to 1 contrast.
- Stretch, rotate, or recolour outside the four versions.

## 3. Favicon set

The `t` is the outline from the wordmark (same trimmed crossbar), centred on its ink box, set 72 percent of the tile height.

Decision: linen `t` on walnut `#3A2A1F`. The oatmeal tile was tested too (`favicon/icon-oatmeal.svg`, kept as an alternate for light-only contexts) and reads equally well at 16 px, but on a light browser tab strip an oatmeal tile disappears, while the walnut tile stays a clear dark square on both light and dark tab strips and matches the walnut header bar. Contrast 11.8 to 1.

| File | Where | Size |
| --- | --- | --- |
| `public/icons/icon.svg` | Browser tab, vector | 100 unit viewBox |
| `public/icons/favicon-16.png`, `favicon-32.png` | Fallback PNG | 16, 32 |
| `app/favicon.ico` | `/favicon.ico`, holds 16 and 32 | 16, 32 |
| `app/apple-icon.png` | iOS home screen | 180 |
| `public/icons/icon-192.png`, `icon-512.png` | Manifest, purpose any | 192, 512 |
| `public/icons/icon-maskable-192.png`, `icon-maskable-512.png` | Manifest, purpose maskable. Full bleed walnut, `t` at 56 percent height so it stays inside the 80 percent safe circle | 192, 512 |

Wiring: `app/layout.tsx` metadata (`icons`, `manifest`, `applicationName`) and `app/manifest.ts` (name Teasel, theme colour `#3A2A1F`, background `#EAE3D7`). The old source icon `app/icon.svg` was removed. Tiles are square with no rounded corners; the operating system applies its own mask. Rules: never place the `t` inside a circle of another colour, never add the full word to a favicon, and keep the walnut tile.

Leftover from the source, not touched because other agents own them: `public/images/brand/wordmark.svg` (the old wordmark, used by `components/layout/SiteFooter.tsx`) and `public/images/brand/og.png`. Both must be replaced when the footer and OG card are rebuilt.

## 4. Logo reveal (header)

Uses the existing blur-in language (`.blur-text-char`, `blur-in`), re-timed for Umber (slower, softer), transform and opacity plus filter blur only. Source timing was 0.7 s per letter with a 28 ms stagger.

| Item | Value |
| --- | --- |
| Artwork | `teasel-wordmark-parts.svg` inlined; each `g1` to `g6` animates on its own |
| Per letter | opacity 0 to 1, `filter: blur(8px)` to 0, `translateY(6px)` to 0 |
| Duration | 900 ms per letter |
| Stagger | 70 ms, in reading order, so the whole word is set at 350 + 900 = about 1.25 s |
| Easing | the existing `--ease-quiet` |
| Start | 150 ms after first paint on the home hero; once per session (store a flag in sessionStorage) |
| Headline rule | The hero headline is readable in under 1 s, so the logo reveal runs alongside it and never delays it |
| Other pages | No reveal. The wordmark is simply present. |
| Hover on the header wordmark | None (it is a link home; focus ring is the custom focus style) |
| Reduced motion | No animation. All six letters at final opacity, no blur, no offset. The still frame is the finished wordmark, so nothing is lost. |
| No JS or before hydration | Letters render at final state (`<noscript>` rule or default style); the reveal is an enhancement, never a hidden-until-loaded state. |
| Accessibility | The link carries `aria-label="Teasel, home"`; the SVG has `aria-hidden` inside it. |

## 5. Typography

All faces are OFL, self-hosted via `next/font` (subset latin, `display: swap`, a matched fallback), from Google Fonts. Display and the critical text weight are preloaded.

| Role | Face | Weights | Source and licence |
| --- | --- | --- | --- |
| Display and statement | Fraunces (variable; opsz, wght, SOFT) | 300 display with SOFT 100; italic 300 for statements; 400 only in the logo | https://github.com/google/fonts/tree/main/ofl/fraunces, SIL OFL 1.1 |
| Text | Hanken Grotesk | 400, 500 | https://github.com/google/fonts/tree/main/ofl/hankengrotesk, SIL OFL 1.1 |
| Figures, specs, prices | Fragment Mono | 400, tabular figures, dotted leaders in the ledger | https://github.com/google/fonts/tree/main/ofl/fragmentmono, SIL OFL 1.1 |

Type scale, tracking and sizes live in DESIGN.md. Brand rules:
- Sentence case everywhere. The only lowercase-only item is the wordmark.
- Display tracking about -0.02em to -0.03em, never wider.
- Labels: Hanken 13 px, caps, +0.08em.
- Old-style figures in running text, tabular figures in specs and prices.
- Never set body text in Fraunces.

## 6. Colour usage

Ratio across any page: oatmeal and mat about 60 percent, walnut black ink and walnut bands about 30 percent (including photographs), fired clay under 5 percent, the rest muted text.

| Colour | Hex | Role |
| --- | --- | --- |
| Oatmeal | `#EAE3D7` | Ground |
| Raised mat | `#E1D8C9` | Card mats, raised surfaces |
| Walnut black | `#2A1F17` | Ink, primary wordmark |
| Walnut | `#3A2A1F` | Header bar over hero, footer, favicon tile |
| Linen | `#F4EDE0` | Text and wordmark on walnut |
| Muted | `#6A5A4C` | Secondary text |
| Fired clay | `#B08A72` | Button fill and active filter only |

Allowed pairs (contrast):
- Walnut black on oatmeal 12.6, on mat 11.4, on clay 5.15 (button labels)
- Muted on oatmeal 5.18 (body size and up), on mat 4.68
- Linen on walnut 11.8; oatmeal on walnut 10.8
- Clay on walnut is 4.39: large text and non-text use only, never body text
- Clay on oatmeal is 2.45: never as text, never as a text border

Not allowed: clay as a ground for muted text, linen on clay, any gradient between brand colours.

## Voice and copy

See COPY.md
