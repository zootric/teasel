# DESIGN.md: Teasel in Umber (Phase 3)

The design system for the new brand. It implements `DIRECTION.md` (the locked spec, the realism standard and the studio-level execution standard) and the approved board `directions/board-b.html`. Tokens live in `app/globals.css` under `@theme`; icons in `components/icons/index.tsx`; fonts in `app/layout.tsx`. This file is the spec those three follow.

**What problem this solves.** The site must feel like a working studio at the end of the day: quiet, warm, editorial, with the furniture as the subject. The system therefore does three things. It gives every surface one warm ground and one raised step so the photographs carry the colour. It puts every product, room and article in the same mat so nothing looks template-built. It sets type and figures with real detail (soft display serif, tabular specs) so the page reads like a catalogue, not a shop theme.

**Audience and feeling targets.** Buyers of made-to-order furniture who compare slowly and read specs. Target feeling bands are in `AUDIT.md` section 11 (light share about 67 percent at 1440, zero shadows, radii 0 to 2 px, photographs 25 to 66 percent of page area).

**Generic-look check (global Visual Design Standards).** None of the 15 tells is used. The brand palette is own, not a framework default; there are no gradients, glass, glows, pills, shadows, bento grids, gradient text or Inter; headlines are light-weight (Fraunces 300), not oversized bold. The one deliberate near-miss is the 176 px hero wordmark; it is the logo, set at weight 400, not a headline.

---

## 1. Principles

1. Depth comes from mats and photographs, never from shadows or blur.
2. One thing dominates per section. The accent (fired clay) appears on the primary button and nowhere else as a fill.
3. Everything snaps to the 12-column grid and a 4 px base.
4. Figures are tabular. Running text uses old-style figures where the font has them.
5. Motion is transform and opacity only, slower and softer than the source, and every effect has a still that looks finished.
6. Touch has no hover. Anything hover does, touch gets through press state or static layout.

---

## 2. Colour

All hex values are final. Contrast ratios are WCAG 2.x relative luminance, computed with a script in this session (not eyeballed). Text needs 4.5:1 (3:1 for 24 px and up, or 19 px bold and up). UI boundaries and focus rings need 3:1.

### 2.1 Roles

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Ground (background) | `--color-ground`, `--color-background` | `#EAE3D7` | The page. About 60 percent of any screen. Carries the paper grain. |
| Raised | `--color-raised`, `--color-chip` | `#E1D8C9` | Mats, chips, form fields, skeleton base. |
| Sunken | `--color-sunken`, `--color-chip-hover` | `#D5C9B6` | Hovered or pressed mat, hovered chip, disabled fill, skeleton shapes. |
| Text, primary | `--color-ink`, `--color-foreground` | `#2A1F17` | Headings, body, labels on light. |
| Text, muted | `--color-ink-muted`, `--color-muted` | `#6A5A4C` | Captions, meta, placeholders. Ground and raised only. |
| Text, muted strong | `--color-ink-muted-strong` | `#5A4B3E` | Muted text inside a hovered (sunken) mat. |
| Primary | `--color-primary`, `--color-walnut`, `--color-footer-background`, `--color-chip-active` | `#3A2A1F` | Header bar over the hero, footer, selected chip, solid dark bands. Every other dark area is a photograph. |
| On primary | `--color-on-primary`, `--color-lamplight`, `--color-surface`, `--color-cream` | `#F4EDE0` | Text and icons on walnut and on photographs. |
| On primary, soft | `--color-lamplight-soft` | `#CDBFAB` | Secondary text on walnut (footer meta). |
| On primary, muted | `--color-cream-muted` | `rgb(244 237 224 / 0.72)` | Body copy on walnut. |
| Secondary | `--color-secondary` | `#2A1F17` | Secondary button edge and label (same value as ink, named for the role). |
| Accent | `--color-accent` | `#B08A72` | Fired clay. Primary button fill only. Never text on ground. |
| Accent hover / active | `--color-accent-hover`, `--color-accent-active` | `#B58F78` / `#A97F66` | Button states. |
| On accent | `--color-on-accent` | `#2A1F17` | The label on clay is walnut black, 5.15:1 (D-017). |
| Border, hairline | `--color-border` | `rgb(42 31 23 / 0.22)` | Dividers, mat edges in forms of rules. Decorative, no ratio needed. |
| Border, strong | `--color-border-strong` | `rgb(42 31 23 / 0.60)` | Field edges, secondary button edge, outlined chips: 3.95:1 on ground, 3.80:1 on raised. |
| Ledger dots | `--color-dotted` | `rgb(42 31 23 / 0.45)` | Dotted leaders. Decorative. |
| Focus | `--color-focus` | `#2A1F17`; `#F4EDE0` inside `[data-surface="dark"]` | 12.6:1 on ground, 11.8:1 for lamplight on walnut. |
| Success | `--color-success` | `#2F5A2B` | Confirmation text and icon. |
| Warning | `--color-warning` | `#7A4E0A` | Caution text and icon. Darkened from the board's `#8A5A0F`, see 2.3. |
| Error | `--color-error` | `#8A2B1B` | Error text, icon, field edge. |
| Error on dark | `--color-error-on-dark` | `#E8B4A2` | Error edge and message on walnut (newsletter). 7.50:1. |
| Selection | `--color-selection`, `--color-selection-text` | `#B08A72` on `#2A1F17` | Text highlight. 5.15:1. |
| Scrollbar thumb | `--color-scroll-thumb` | `#857463` | 3.52:1 against ground. |
| Veil | `--color-veil` | `rgb(58 42 31 / 0.70)` | Flat walnut veil where lamplight text must sit on a photograph. 4.52:1 over pure white, so it holds over any photo. |
| Lightbox base | `--color-black` | `#1B130D` | Backdrop (used at 80 percent). A warm near-black, never `#000`. |

The framework palette is reset (`--color-*: initial`). Only these colours exist as utilities.

### 2.2 Allowed text pairs (every one computed)

| Foreground | Background | Ratio | Needs | Result | Use |
| --- | --- | --- | --- | --- | --- |
| Ink `#2A1F17` | Ground `#EAE3D7` | 12.60 | 4.5 | Pass | Body, headings |
| Ink | Raised `#E1D8C9` | 11.38 | 4.5 | Pass | Text in mats, chips, fields |
| Ink | Sunken `#D5C9B6` | 9.84 | 4.5 | Pass | Hovered mat, hovered chip |
| Ink | Clay `#B08A72` | 5.15 | 4.5 | Pass | Primary button label |
| Ink | Clay hover `#B58F78` | 5.48 | 4.5 | Pass | Button hover |
| Ink | Clay active `#A97F66` | 4.53 | 4.5 | Pass | Button pressed (tightest pair, do not darken further) |
| Ink | Lamplight `#F4EDE0` | 13.80 | 4.5 | Pass | Fields on lamplight bands, skip link |
| Muted `#6A5A4C` | Ground | 5.18 | 4.5 | Pass | Captions, meta |
| Muted | Raised | 4.68 | 4.5 | Pass | Caption in a mat, placeholder |
| Muted strong `#5A4B3E` | Sunken | 5.12 | 4.5 | Pass | Caption in a hovered mat |
| Lamplight `#F4EDE0` | Walnut `#3A2A1F` | 11.78 | 4.5 | Pass | Header bar, footer, selected chip |
| Lamplight soft `#CDBFAB` | Walnut | 7.60 | 4.5 | Pass | Footer meta, hero eyebrow |
| Cream muted (72%) | Walnut | 6.89 | 4.5 | Pass | Body on walnut |
| Lamplight | Ink | 13.80 | 4.5 | Pass | Lightbox controls |
| Lamplight | Veil over white (worst case) | 4.52 | 4.5 | Pass | Labels over photographs |
| Success `#2F5A2B` | Ground | 6.29 | 4.5 | Pass | Messages |
| Success | Raised | 5.68 | 4.5 | Pass | Messages in fields |
| Warning `#7A4E0A` | Ground | 5.64 | 4.5 | Pass | Messages |
| Warning | Raised | 5.09 | 4.5 | Pass | Messages in fields |
| Error `#8A2B1B` | Ground | 6.74 | 4.5 | Pass | Messages |
| Error | Raised | 6.09 | 4.5 | Pass | Messages in fields |
| Error | Sunken | 5.27 | 4.5 | Pass | Message in a hovered mat |
| Error on dark `#E8B4A2` | Walnut | 7.50 | 4.5 | Pass | Newsletter error |

Non-text: ink focus ring on ground 12.60, ink ring on clay 5.15, lamplight ring on walnut 11.78 (all at least 3). Strong border on ground 3.95 and raised 3.80 (at least 3). Scroll thumb 3.52.

### 2.3 Pairs rejected

| Pair | Ratio | Why it is out | What replaces it |
| --- | --- | --- | --- |
| Muted `#6A5A4C` on sunken `#D5C9B6` | 4.04 | Below 4.5, and the hovered mat is exactly where captions sit | Muted strong `#5A4B3E` (5.12), applied by `.mat-muted` on hover |
| Warning `#8A5A0F` (board value) on raised | 4.19 | Below 4.5 | Warning `#7A4E0A` (5.09 on raised) |
| Warning on sunken | 4.40 | Below 4.5 | Do not place warning text on a hovered mat |
| Clay `#B08A72` on ground, as text or icon | 2.45 | Far below 4.5 and below 3 | Clay is a fill only |
| Clay on walnut, as body text | 4.39 | Misses 4.5 by 0.11 | Allowed only for 24 px and larger text or graphics (3:1) |
| Lamplight on clay | 2.68 | Below 3 | Labels on clay are always ink |
| Walnut `#3A2A1F` on clay | 4.39 | The spec uses walnut black `#2A1F17` (5.15), not walnut | Ink |
| Ink at 50 percent as an input edge | 3.00 on ground, 2.92 on raised | Fails 3:1 on raised | 60 percent (3.80 on raised) |
| Hairline `rgb(42 31 23 / .22)` as an input edge | 1.54 | Decorative only | Strong border |
| Rust `#9A4A2B` and the soft clay `#AE9B8C` | n/a | Closed in D-017 (feeling profile and traceability) | Fired clay |
| Disabled labels | 4.04 (muted on sunken) | Disabled controls are exempt from WCAG contrast, but this is the lowest used | Keep the label readable, signal disabled with `aria-disabled` and the flat sunken fill |

### 2.4 Proportion and rhythm

60 percent ground, 30 percent raised, photographs and walnut, 10 percent accent and state. Sections alternate between ground, raised mat and photograph so no two neighbours repeat (`DIRECTION.md`). Dark bands are the header over the hero, the footer, and full-bleed photographs, matching the source's 22 to 31 percent dark share.

---

## 3. Type

Faces (all OFL, self-hosted by `next/font/google`, `display: swap`, size-adjusted fallbacks generated by next/font):

| Face | Role | Axes and weights |
| --- | --- | --- |
| Fraunces | Display, section, subsection, article titles, wordmark | Variable, `SOFT` 100 and `opsz` automatic, weight 300 for headings and 400 for the wordmark and article titles |
| Fraunces Italic | Statement and pull quotes | Separate instance, not preloaded, weight 300 |
| Hanken Grotesk | All running text, nav, labels, buttons | Variable 400 and 500 (one file) |
| Fragment Mono | Prices, dimensions, ledger values | 400, tabular and lining figures |

Fallback stacks: Fraunces falls back to Iowan Old Style, Georgia, serif; Hanken to system-ui, Helvetica Neue, Arial; Fragment Mono to ui-monospace, Menlo. The weight in transfer for Fraunces is the one cost to watch: the latin file is about 120 KB (italic about 130 KB, loaded only where used). If the Lighthouse run in Phase 7 flags it, drop the `opsz` axis first.

### 3.1 Roles (fluid scale)

Each role runs linearly from its phone size at a 390 px viewport to its desktop size at 1440 px and holds at both ends. The CSS tokens are `--text-<role>` with `--line-height` and `--letter-spacing` companions; each has a `.type-<role>` class.

| Role | Class | Face and weight | Phone (390) | Desktop (1440) | Line height | Tracking | Measure | Wrapping |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Display XL (hero wordmark) | `type-display-xl` | Fraunces 400, SOFT 100, opsz 144 | 117 px | 176 px | 0.9 | -0.05em | one word | balance |
| Display (page H1) | `type-display` | Fraunces 300, SOFT 100 | 56 px | 96 px | 1.0 | -0.03em | 14 to 18ch | balance |
| Section (H2) | `type-section` | Fraunces 300 | 36 px | 56 px | 1.1 | -0.02em | 20 to 28ch | balance |
| Subsection (H3) | `type-subsection` | Fraunces 300 | 26 px | 36 px | 1.15 | -0.015em | 26 to 34ch | balance |
| Article title (H2 in articles, article cards) | `type-article` | Fraunces 400 | 22 px | 28 px | 1.25 | -0.01em | 30 to 40ch | balance |
| Statement | `type-statement` | Fraunces Italic 300 | 26 px | 40 px | 1.25 | -0.01em | 26ch max | balance, hanging punctuation |
| Lead | `type-lead` | Hanken 400 | 18 px | 22 px | 1.5 | -0.005em | 52ch max | pretty |
| Body | `type-body` | Hanken 400 | 16 px | 17 px | 1.6 | 0 | 65ch max (55 to 75) | pretty |
| Copy (captions, card text) | `type-copy` | Hanken 400 | 14 px | 15 px | 1.5 | 0 | 45 to 60ch | pretty |
| Nav | `type-nav` | Hanken 500 | 15 px | 16 px | 1.2 | +0.005em | one line | none |
| Label | `type-label` | Hanken 500, uppercase | 13 px | 13 px | 1.3 | +0.08em | one line | none |
| Small (meta) | `type-small` | Hanken 400 | 13 px | 13 px | 1.5 | +0.01em | 40 to 55ch | pretty |
| Button | `type-button` | Hanken 500 | 16 px | 16 px | 1 | +0.005em | one line | none |
| Price | `type-price` | Fragment Mono 400, tabular lining | 14 px | 16 px | 1.3 | 0 | one line | none |
| Numeral (product page price) | `type-numeral` | Fragment Mono 400, tabular lining | 24 px | 32 px | 1.1 | -0.01em | one line | none |
| Spec (ledger) | `type-spec` | Fragment Mono 400, tabular lining | 14 px | 14 px | 1.5 | 0 | ledger width | none |
| Logo | `type-logo` | Fraunces 400, SOFT 100, opsz 144, lowercase | 28 px | 28 px | 1 | -0.045em | one word | none |

That is 17 roles. Display (96) to body (17) is 5.6:1 at desktop and display XL (176) to body is 10:1; display (96) to the 16 px phone body is 6:1, meeting the quality bar line "display to text at least 6:1 in size".

### 3.2 Typographic rules

- **Orphans and widows:** headings use `text-wrap: balance`; paragraphs, leads and captions use `text-wrap: pretty`. No single word on a last line; where a browser lacks support, the copy is edited, not the box.
- **Measure:** 55 to 75 characters for body and lead (`max-width` is set in `ch` on the class). Captions 45 to 60. Never wider than 75ch.
- **Hanging punctuation:** quotes and the statement use `hanging-punctuation: first last` where supported, and `.hang-quote` (`text-indent: -0.42em`) elsewhere, so the opening mark sits outside the text edge.
- **Figures:** running text sets `font-variant-numeric: oldstyle-nums proportional-nums` (Hanken falls back to lining silently if a glyph set lacks old-style forms; checked visually in Phase 7). Prices, dimensions, lead times and ledger values use Fragment Mono with tabular lining figures so columns align.
- **True italics only.** Fraunces Italic is a drawn italic, never a slanted roman.
- **No uppercase except the label role.** Sentence case everywhere else.
- **Optical alignment:** the wordmark and the first line of a statement are nudged left by the side bearing of the first glyph (`-0.04em` on the wordmark at display XL, `-0.03em` on statements) so the ink edge, not the box edge, sits on the grid line. Numerals in the ledger right-align on the decimal point by being tabular.
- **No em or en dashes, no arrow glyphs, sentence case** (project writing rules).

---

## 4. Space, radius, depth, borders

**Space scale (4 px base).** Every value is a multiple of 4. Tailwind's spacing step stays 0.25 rem, so `p-3` is 12, `gap-6` is 24.

| Step | px | Use |
| --- | --- | --- |
| 1 | 4 | Hairline gaps, icon to label inside a dense control |
| 2 | 8 | Chip gap, ledger row padding, icon to label |
| 3 | 12 | Mat padding, phone grid gutter |
| 4 | 16 | Inside cards, field padding |
| 5 | 20 | Phone page margin |
| 6 | 24 | Desktop grid gutter, card to card |
| 8 | 32 | Group gap |
| 10 | 40 | Tablet page margin |
| 12 | 48 | Heading to content |
| 16 | 64 | Desktop page margin, phone section gap |
| 22 | 88 | Tablet section gap |
| 28 | 112 | Desktop section gap |

Section vertical rhythm is `--section-y`: 64 phone, 88 tablet, 112 desktop.

**Radius.** 0 to 2 px only. Mats are 2 px, the image inside a mat is 1 px, controls (buttons, fields, chips) are 2 px, full-bleed photographs are 0. Every Tailwind `rounded-*` step is remapped into the range (`rounded-lg`, `rounded-2xl` and the rest all resolve to 2 px), so source classes cannot reintroduce soft corners.

**Depth.** No shadows, no blur, no glass. `--shadow-*`, `--drop-shadow-*`, `--inset-shadow-*` and `--blur-*` are reset to nothing. Depth is made three ways: the mat (raised over ground), the hovered mat (one step darker, image lifts 4 px) and photographs.

**Borders.** 1 px. Hairline for dividers and rules; strong for anything that must be found by eye (fields, secondary button, outlined states). No double borders. Mats have no border; the tone step is the edge.

---

## 5. Grid

One 12-column grid per breakpoint. Everything snaps to it: card edges, text blocks, image edges. Photographs may bleed to the viewport edge; text never does.

| Breakpoint | Range | Margin | Gutter | Column width (at the range ends) | Section gap |
| --- | --- | --- | --- | --- | --- |
| Phone | below 810 | 20 | 12 | 12.3 px at 320, 18.2 px at 390, 53.1 px at 809 | 64 |
| Tablet | 810 to 1199 | 40 | 20 | 42.5 px at 810, 74.9 px at 1199 | 88 |
| Desktop | 1200 and up | 64 | 24 | 67.3 px at 1200, 87.3 px at 1440 | 112 |

Above 1440 the frame stops growing (`--frame-max: 1440px`): text and grid stay in the centred 1312 px content width (1440 minus two 64 px margins); full-bleed photographs continue to the viewport edge. Content width at 1440 is 1312 px; a 3-column card is 310 px, a 4-column tile is 421 px, a 6-column feature is 644 px, a 7-column product image is 755 px.

Implementation: `.grid-12` (12 equal columns, `column-gap: var(--gutter)`) and `.page-margin` (`padding-inline: var(--margin)`) in `globals.css`; placement with Tailwind `col-span-*` and `col-start-*`. `--margin`, `--gutter` and `--section-y` switch at 810 and 1200. The existing `.frame` class is kept (width, max-width, centred) and does not add padding, so current pages do not shift.

Page layouts on the grid (cards inside them are in section 9):

| Page | Phone | Tablet | Desktop |
| --- | --- | --- | --- |
| Shop grid | 1 column (12) | 2 columns (6 and 6) | 4 columns (3 each); first row opens on a 6-column feature card |
| Product | Image, then ledger, stacked | Image 7 columns, ledger 5 | Image 7 columns (cols 1 to 7), ledger 5 columns (cols 8 to 12), 24 px gutter |
| Lookbook | 2 columns (6 and 6) | 2 columns (6 and 6) | 3 columns (4 each), two-height rhythm |
| Journal index | Stacked | Two-up (6 and 6) | Row: title 1 to 4, image 5 to 8, excerpt 9 to 12 |
| Materials | 1 column | 3 columns (4 each) | 3 columns (4 each) |
| Home statement and copy | 12 | 10, starting at column 2 | 8, starting at column 3 |

---

## 6. Motion

Principle: slower and softer than the source, transform and opacity only, one easing family. Source values in the right-hand column of each token in `globals.css`.

### 6.1 Tokens

| Group | Token | Value |
| --- | --- | --- |
| Easing | `--ease-quiet` | `cubic-bezier(0.22, 0.61, 0.36, 1)`, soft settle, the default |
| Easing | `--ease-inout` | `cubic-bezier(0.45, 0.05, 0.25, 1)`, header theme, panels, skeleton |
| Easing | `--ease-lift` | `cubic-bezier(0.2, 0.6, 0.2, 1)`, the mat image lift (from the board) |
| Duration | `--duration-instant` | 120 ms, press feedback on touch |
| Duration | `--duration-fast` | 240 ms |
| Duration | `--duration-base` | 400 ms |
| Duration | `--duration-slow` | 600 ms |
| Duration | `--duration-slower` | 900 ms |
| Stagger | `--motion-glyph-stagger` | 32 ms per character (source 28) |
| Stagger | `--motion-row-stagger` | 80 ms per column in a grid row, cap 240 ms (new; source had none) |

Under 400 ms every interaction gets a visible response (Doherty): press states are 120 ms.

### 6.2 Effects, retimed

Every effect from `AUDIT.md` section 6 is kept and re-targeted. "Reduced" is the variant under `prefers-reduced-motion: reduce`.

| Effect | Where | Trigger | Spec (new) | Source | Reduced |
| --- | --- | --- | --- | --- | --- |
| Letter blur-in | Every H1 and section heading, hero wordmark | IntersectionObserver, once | 850 ms per glyph, from opacity 0, blur 6 px, y 8 px; 32 ms stagger; `--ease-quiet` | 700 ms, 10 px, 10 px, 28 ms | Heading shown at once, no blur, no movement |
| Fade-up reveal | Cards, copy blocks, buttons, links | IntersectionObserver threshold 0.5, once | 900 ms, rise is 0.55 of the component's offset (30 px becomes 16 px, 15 becomes 8, 5 becomes 3); optional row stagger | 600 ms, 30 px | Shown at once, no rise |
| Scroll-linked word fill | Home statement | Scroll position (rAF) | Per word 400 ms colour transition, 10 percent to 100 percent ink between 90 percent viewport entry and 35 percent exit | 300 ms | Fully inked, no scroll link |
| Card hover | Product, collection, lookbook, gallery cards | Hover or focus-visible, fine pointer, 810 and up | Mat steps from raised to sunken over 600 ms and the image lifts 4 px (`--ease-lift`). No veil, no blur, no sliding label: the name and price are already in the mat | Veil plus sliding label, 500 ms | Tone change only, no lift (transition about 0) |
| Nav roll | Header links | Hover or focus | Label slides up 100 percent to a duplicate in full ink, 600 ms | 500 ms | No roll; colour change only |
| Header theme | Home, contact | Scroll past hero | Walnut bar with lamplight text becomes ground with ink text, 500 ms `--ease-inout` | 300 ms | Switches instantly |
| Gallery strip | Product pages | Always on | 90 s linear loop, pauses on hover and on focus within | 60 s | Static horizontal scroller, no loop |
| Lightbox | Lookbook, strip | Click or Enter | 450 ms fade of the backdrop (warm near-black at 80 percent) and image; arrows step, Escape closes, scroll locked, focus trapped and restored | 300 ms | Opens without fade |
| Filter chips | Lookbook | Click | 400 ms tone change (oatmeal to walnut); the grid re-renders and new tiles reveal with a 900 ms fade-up | 300 ms | Tone change at once, tiles appear at once |
| Journal row hover | Journal index | Hover, fine pointer | Image scales 1.02 over 1100 ms | 700 ms | No scale |
| Arrow nudge | Text links with an icon | Hover | Icon moves 2 px up and right over 400 ms (only where an icon is used; the site's default text link has none) | 300 ms | No move |
| Text link underline | All text links | Hover, focus | The 1 px underline draws left to right (scaleX, 400 ms) | none | Underline present, no draw |
| Footer link | Footer nav | Hover | Opacity to 60 percent over 400 ms | 300 ms | Instant |
| Menu and cart panels | Phone header | Click | 240 ms opacity fade as the header turns walnut and the panel opens | Instant | Instant |
| Skeleton | Every loading state | While loading | 1.6 s opacity pulse between 1 and 0.55 | none | Static |

Not added: smooth scroll, route transitions, a loader, a cursor, parallax, counters. Reduced motion never removes content or colour changes.

---

## 7. Paper grain background

**Look.** The ground carries a very fine tooth like uncoated cotton stock under raking light. It is felt rather than seen: peak-to-peak luminance variation under 3 percent, so the oatmeal still reads as `#EAE3D7` and the contrast figures in section 2 hold (a 3 percent swing on the ground moves ink contrast by under 0.4).

**Source: a real scan, never CSS noise and never SVG turbulence.** Phase 5 supplies it as an image:

1. Scan or photograph (diffuse light, flat, 1200 dpi equivalent) a sheet of warm uncoated cotton or oatmeal paper.
2. Convert to greyscale, remove the vignette and any gradient (high-pass filter), centre the mean at mid grey.
3. Compress the tonal range so the standard deviation is about 1 percent and the peak-to-peak under 3 percent.
4. Make it seamless at 512 by 512 px (offset-and-heal), export 8-bit greyscale WebP, 40 KB or less, saved as `public/images/texture/paper-grain.webp`. A 2x variant is not needed because the grain is below the visible threshold at high density.
5. Check at 100 percent on a 1x and a 2x screen that no tile edge or repeat is visible and that a screenshot sampled over a flat area has a mean within 1 L* of the flat colour.

**Use.** `--paper-grain-url` in `:root` is `none` today, so nothing loads and nothing 404s. When the asset exists, set it to `url(/images/texture/paper-grain.webp)` in that one place. `body` and `.mat` already apply it with `background-blend-mode: multiply` at `--paper-grain-size` (512 px). The grain is not applied to photographs, the walnut bands, form fields, or the lightbox. Mats carry the same texture so they read as the same stock one step darker. `background-attachment` stays `scroll` (fixed breaks on iOS).

---

## 8. Details: focus, selection, scrollbar

| Detail | Spec |
| --- | --- |
| Focus ring | `:focus-visible` shows a 2 px solid ring in `--color-focus`, 3 px outside the element, square. Ink on light surfaces; lamplight inside any element marked `data-surface="dark"` (header bar, footer, hero, lightbox, dark photographic bands). Never removed without this replacement. The ring follows the element's own edge, so mats get a 2 px rectangle 3 px off the mat. Mouse clicks do not show it. |
| Selection | Fired clay background with walnut black text (5.15:1). Distinct from the walnut chip so a selected word never looks like a selected filter. |
| Scrollbar | Desktop pointers only (`hover: hover` and `pointer: fine`): `scrollbar-width: thin`, thumb `#857463`, track the ground. Standard properties only. Touch keeps the system bar. |
| Skip link | Visible on focus, top left, lamplight fill with ink text. |
| Tap highlight | Transparent on links, buttons and summaries; press feedback is the sunken tone instead. |
| Overscroll | `overscroll-behavior: none` on the body. |
| iOS fields | 16 px floor on every field at 768 px and below (rule kept in `globals.css`). |

---

## 9. Card system

All cards are mats: a `#E1D8C9` frame with 12 px padding and a 2 px outer radius, the image inside at 1 px radius, and the text inside the mat under the image. No card has a border, shadow or overlay. Where a card is a link or button, the whole mat is the target (at least 44 px in both directions at every breakpoint) and the product name is the accessible name; the price is read after it.

### 9.0 Shared state recipe

Cards differ in anatomy and size, but their states follow one recipe, so the same state always looks the same (law of similarity).

| State | Recipe | Notes |
| --- | --- | --- |
| Default | Raised mat, ink name, muted caption, image at rest | |
| Hover (fine pointer, 810 and up) | Mat to sunken (`#D5C9B6`) over 600 ms, image lifts 4 px (`translateY(-4px)`, `--ease-lift`), captions switch to muted strong (5.12:1) | Transform and opacity on the image; the mat tone is a colour change. Clickable cards only. |
| Focus-visible | 2 px ink ring 3 px outside the mat; no tone or lift change on its own | Keyboard focus also applies the hover tone so the focused card is clearly identified. |
| Active (pressed) | Mat to sunken within 120 ms, image back at rest, no lift | The only feedback touch gets. |
| Loading skeleton | Mat stays; inside it flat `#D5C9B6` shapes in the exact footprint of the real content (image block at its aspect ratio, name bar 60 percent wide and 16 px high, price bar 20 percent wide and 14 px high); 1.6 s opacity pulse | Same size as the loaded card, so no layout shift. `aria-busy="true"` on the grid. |
| Empty | The container, not the card, carries the empty state: a single raised mat spanning the grid with a title, one sentence, and the one action that fixes it (clear filters, browse all) | Each card section below gives the empty case. |
| Touch behaviour | No hover tone, no lift, no veil. Press tone only. Horizontal rows scroll with `scroll-snap-type: x proximity` and a 20 px peek of the next item. | `@media (hover: none)` and `(hover: hover) and (pointer: fine)` gate everything. |

Sizes below are computed from the grid in section 5 (inner image width is the card width minus 24 px of mat padding).

### 9.1 Product card

- **Anatomy:** mat; image 4:5; caption row with name (Hanken 500, 16) left and price (`type-price`) right; one line below for the collection or material (small, muted).
- **Sizes:** phone 1 column, 350 px at 390 (image 326 by 408); tablet 2 columns, 355 px at 810 up to 549 px at 1199; desktop 4 columns of 3 grid columns, 250 px at 1200 and 310 px at 1440 (image 286 by 357 at 1440). The first desktop row opens on the feature card (below). Row gap equals the gutter.
- **Phone caption:** name above price (stacked, 2 px apart) when the mat is under 300 px wide, otherwise the row.
- **States:** as the shared recipe. Skeleton shows the 4:5 block, name bar, price bar. Empty (no pieces match a filter): "Nothing matches that filter" with a clear-filters button and a text link to the full collection; copy is final in `COPY.md`. Touch: static, press tone.

### 9.2 Feature card (shop, wide)

- **Anatomy:** a product card spanning 6 columns on desktop: image fills the mat height to match the row (minimum 420 px, `object-fit: cover`, focal point set per image), caption row below as in the product card.
- **Sizes:** phone and tablet full width (12 columns), image 4:3 at 326 by 245 (phone); desktop 644 px at 1440 (image 620 by about 560).
- **States:** shared recipe. Skeleton is one wide block. It never appears alone in the grid; if it is the only item the empty state shows instead.

### 9.3 Collection card

- **Anatomy:** mat; image 3:2; collection name (`type-article`, Fraunces 400) and a piece count in Fragment Mono ("9 pieces") on one line; one line of copy (`type-copy`, muted, two lines max).
- **Sizes:** phone 350 px full width (image 326 by 217); tablet 355 to 549 px (6 columns); desktop 644 px (6 columns).
- **States:** shared recipe. Empty collection: image slot shows a flat sunken block with the expand-free "Pieces arrive soon" copy line; the card is not a link. Skeleton: 3:2 block, 70 percent bar, two copy bars.

### 9.4 Feature and material card

- **Anatomy:** mat; image 4:5; name (Hanken 500, 16) and one sentence (`type-copy`, muted); no price. Material cards carry a mono spec line ("Oiled walnut, 14 mm") under the name.
- **Sizes:** phone 350 px full width, stacked; tablet 3 columns of 4 grid columns, 230 px at 810 (copy trimmed to two lines) up to 360 px at 1199; desktop 3 columns of 4, 421 px at 1440 (image 397 by 496).
- **States:** shared recipe when linked; when informational (no link) it has no hover tone and no lift and is not focusable. Skeleton and empty as the product card.

### 9.5 Gallery frame (product strip)

- **Anatomy:** square mat (image 1:1), no caption; an Expand icon (20 px) on a 32 px ground-colour square in the bottom right of the image, shown on hover and focus for fine pointers and always on touch (there is no hover to reveal it). The frame is a button that opens the lightbox with its index.
- **Sizes:** the strip is a horizontal loop of mats, each 3 columns wide on desktop (310 px at 1440, 4 visible and bleeding off the right margin), 2.3 visible on tablet (6 columns each at 355 px), 1.4 visible on phone (270 px mats with a 12 px gap and a 20 px peek).
- **States:** shared recipe plus: hover pauses the 90 s loop; focus within pauses it; reduced motion makes it a static scroller. Active: the frame presses to sunken, then the lightbox opens (450 ms fade). Skeleton: square sunken block. Empty (a product with no extra images): the strip is omitted, never an empty row.

### 9.6 Lookbook tile

- **Anatomy:** mat; image at one of two heights (tall 2:3 or short 4:5, assigned by the data in a fixed rhythm so neighbours differ); caption row with room name (Hanken 500, 16) left and the piece name (small, muted) right; the tile opens the lightbox.
- **Sizes:** phone and tablet 2 columns of 6 grid columns, 169 px wide at 390 (image 145 wide, 218 or 181 high), 355 px at 810; desktop 3 columns of 4 grid columns, 421 px at 1440 (image 397 wide, 596 or 496 high). On phone the caption stacks (room above piece).
- **States:** shared recipe. Skeleton: tall and short blocks in the same rhythm. Empty (a room filter with no tiles): one raised mat across the grid, "No rooms yet for that filter", with a button that resets to all.

### 9.7 Article card (journal)

Two forms. The index row is a mat spanning the row on desktop; the compact card is used in related articles and on tablet and phone.

- **Compact anatomy:** mat in a two-column grid: square image 96 px (phone) or 112 px (tablet) on the left, then category (label role, muted), title (`type-article`, two lines max), one line of excerpt (`type-copy`, muted).
- **Index row anatomy (desktop):** title and "Read more" text link in columns 1 to 4, image (3:2) in columns 5 to 8 inside the mat, excerpt and category in columns 9 to 12. The image scales 1.02 on hover over 1100 ms in addition to the mat tone change.
- **Sizes:** phone compact 350 px (image 96 square, text 218 px); tablet two-up, 355 px at 810; desktop index row 1312 px wide at 1440 with the image 397 by 265.
- **States:** shared recipe. Skeleton: square block and three bars. Empty (no articles): a single mat with "The journal is being written" and a link to the shop.

### 9.8 Author card

- **Anatomy:** mat; portrait square (96 px phone, 120 px tablet and desktop), name (Hanken 500, 16), role (small, muted, one line), a two-sentence bio (`type-copy`, 55 to 65ch); an optional text link to the author's articles.
- **Sizes:** phone full width (350 px), portrait left with text right; tablet and desktop 6 columns (355 to 549 px, 644 px at 1440).
- **States:** not a link by default (no hover tone). When it links to the author's articles it follows the shared recipe. Skeleton: square block, name bar, two bio bars. Empty (no portrait): a monogram tile, the author's first initial in Fraunces 400 at 48 px, ink on sunken.

### 9.9 Filter chip

- **Anatomy:** a tab, not a pill: oatmeal `#E1D8C9`, 2 px radius, 44 px minimum height, padding 10 and 18, label Hanken 500 16. Selected: walnut `#3A2A1F` fill, lamplight label, and a 2 px fired clay edge along the bottom to carry the accent into the active filter.
- **Sizes:** same at every breakpoint. The row wraps on tablet and desktop with an 8 px gap. On phone it is a single scrolling row (`overflow-x: auto`, snap proximity, hidden scrollbar, 20 px peek of the next chip, no edge fade).
- **States:** default raised; hover (fine pointer) sunken, 400 ms; focus-visible ring; active (pressed) sunken then walnut on release; selected as above with `aria-pressed="true"`; loading is three 88 by 44 sunken blocks; empty (a chip whose filter has no results) is `aria-disabled`, muted label (4.68:1 on raised), no hover change. Touch: press tone only.

### 9.10 Buttons

All buttons: Hanken 500 16, minimum 48 px high, padding 16 and 28, 2 px radius, no shadow, no icon by default.

| Button | Default | Hover | Focus-visible | Active | Loading | Disabled |
| --- | --- | --- | --- | --- | --- | --- |
| Primary | Clay `#B08A72` fill, ink label (5.15:1) | `#B58F78` over 400 ms | 2 px ink ring, 3 px out | `#A97F66` within 120 ms | Label changes to the present tense ("Sending"), `aria-busy`, a 2 px ink bar sweeps along the bottom edge (transform), button stays the same width | Sunken fill, muted label, `aria-disabled`, no hover |
| Secondary | Transparent, 1 px strong border, ink label | Fill raised | Ring as above | Fill sunken | Same sweeping bar | Border and label at muted |
| Secondary on dark | Transparent, 1 px lamplight at 70 percent border, lamplight label | Fill lamplight at 12 percent | Lamplight ring | Fill lamplight at 20 percent | Same | Label cream muted |
| Text link | Ink, 1 px hairline underline 4 px below the text | Underline becomes ink and draws from the left (scaleX, 400 ms) | Ring around the text | Underline ink, text unchanged | n/a | n/a |

No arrow glyphs after links. Where a direction cue is wanted (gallery step, lightbox), an icon from section 11 is used on its own, never appended to a text link. Touch: the two filled buttons keep 48 px height; nothing relies on hover.

Sizes by breakpoint: the primary button is full width on phone (350 px at 390), auto width (at least 200 px) on tablet and desktop. Two buttons side by side only on desktop; they stack with a 12 px gap below.

### 9.11 Form field

- **Anatomy:** a visible label above (Hanken 500, 14, ink), the field, then an optional hint (small, muted) and a message slot (never only a toast). Field: raised `#E1D8C9` fill, 1 px strong border (3.80:1 on raised), 2 px radius, 48 px high (textarea 144 px minimum), padding 12 and 16, text 16 px (iOS safe), placeholder muted (4.68:1).
- **Sizes:** full width of its column at every breakpoint; in the enquiry form two short fields sit side by side from tablet up (6 and 6 columns), single column on phone.
- **States:**

| State | Look |
| --- | --- |
| Default | As anatomy |
| Hover | Fill sunken, border ink at 60 percent unchanged |
| Focus-visible | Border becomes solid ink (1 px) plus the 2 px ink ring 2 px out |
| Active (typing) | Same as focus; the label stays above, never a floating placeholder |
| Filled | Ink text on raised |
| Error | Border 2 px error `#8A2B1B`; below the field, the Alert icon (16 px) and a specific message in error colour ("Enter an email address like name@example.com"), linked by `aria-describedby`, `aria-invalid="true"`; shown on blur, not on first keystroke |
| Success | Check icon (16 px) in success colour at the right inside the field, only for fields where confirmation helps (email) |
| Disabled | Sunken fill, muted text, no border change, `disabled` |
| Loading | Field shape rendered as a sunken skeleton block while the form definition loads; `readonly` while submitting |
| Empty | Placeholder shown; empty is not an error until blur on a required field |

Touch: tap target is the whole 48 px field; the label is tied with `for`/`id` so tapping it focuses the field.

### 9.12 Enquiry form

The product page's call to action. Pieces are made to order, so the form is the purchase path.

- **Anatomy:** inside a raised mat in the ledger column: heading (`type-subsection`, "Enquire about this piece" as the starting copy, final in `COPY.md`), the price (`type-numeral`) above the form, the selected piece shown read-only with a mono reference, then fields: name, email, phone (optional, labelled so), preferred timing (select), message (textarea), a consent line for replies, and the primary button. The lead time sits under the button as a small muted line.
- **Sizes:** phone full width, stacked, button full width; tablet two-column inside the mat, 6 grid columns wide at the page level; desktop 5 columns (cols 8 to 12), 533 px at 1440 with 509 px of inner width. The price sits above the button as the spec requires (`DIRECTION.md`).
- **States:**

| State | Look and behaviour |
| --- | --- |
| Default | Fields empty with placeholders and visible labels |
| Hover, focus, active | As the form field and primary button |
| Validating | Per-field on blur; the first invalid field takes focus on submit and the error summary line above the button names the count ("2 fields need attention") |
| Submitting | Primary button in the loading state, fields `readonly`, nothing the user typed is cleared |
| Error (server) | A mat-width message above the button, Alert icon, plain words, the user's text kept, a retry that is the same button |
| No internet | "You appear to be offline. Your message is saved here; send it when you reconnect." Draft kept in memory and re-sent on `online` |
| Slow network | After 3 seconds the button label gains "Still sending" |
| Success | The form is replaced inside the same mat by a Check icon (24 px), "Thank you" in `type-article`, one sentence on when the studio replies, and a text link back to the collection |
| Empty (no product context) | The select asks which piece; the rest is unchanged |
| Skeleton | Heading bar, five field blocks, button block |

Touch: autocomplete attributes on name, email and tel; the keyboard types are `email`, `tel`; the primary button stays visible above the keyboard because the form scrolls, nothing is `position: fixed`.

---

## 10. States beyond cards

Designed with the same recipe and owned by the later page phases: 404 (a full-bleed photograph, display type, one text link home), offline banner (raised strip, Alert icon, "You appear to be offline"), permission and session notes (raised mat, specific words, one route back), the lightbox (walnut-black backdrop at 80 percent, lamplight Close and step controls at 44 px, focus trapped), the cart panel on phone (it explains made-to-order and points to the enquiry), and the first frame on reload (the real header, ground and hero frame with the paper tone, no flash).

---

## 11. Icons

**Spec.** A custom Teasel set, drawn on a 24 px grid with a 2 px margin (live area 20 px), stroke 1.5 px, `stroke-linecap: square`, `stroke-linejoin: miter` (limit 10), no fills, no rounded terminals. The flat cuts and mitred corners echo Hanken Grotesk. Colour is `currentColor`, so icons take the text colour and the focus and state rules of their parent. Used sparingly: an icon only appears where a word cannot do the job (open menu, close, step, expand, state). Sizes are 16, 20 and 24; the 1.5 px stroke scales with the size.

File: `components/icons/index.tsx`, exporting one React component per icon (`ArrowUpRightIcon` and so on), the `icons` map, and the `IconName` and `IconProps` types. Decorative icons are `aria-hidden`; pass `title` to give one an accessible name. The Phase 6 work replaces the source's inline SVGs with these.

**What the current site uses (audit of `components/` and `app/`):**

| Source use | Where | New icon |
| --- | --- | --- |
| Arrow, 8 px, up and right (`ArrowIcon`) | `ArrowLink` | `ArrowUpRight` (kept for external links and the gallery; text links no longer take an arrow, see 9.10) |
| Burger, 18 by 14 SVG | `SiteHeader` phone | `Menu` |
| Close cross, 14 by 14 SVG | `SiteHeader` phone | `Close` |
| Text word "Close" | `Lightbox` | `Close` (with the visible word kept for the label) |
| Text glyph for up-right arrow | `CartPanel` "Browse the shop" | Removed (no arrow glyphs after links) |
| Text glyph for right arrow | `ArticleRow` "Read more" | Removed |
| Wordmark SVG | `SiteFooter`, brand | Not an icon; owned by Phase 4 |

**Icons added for the new system's states and controls:** `ArrowRight`, `ArrowLeft`, `ChevronLeft`, `ChevronRight` (lightbox and strip steps), `ChevronDown` (selects, disclosures), `Plus`, `Minus` (accordions if used), `Check` (success), `Alert` (error and warning), `Search` (no-results state), `Bag` (phone enquiry panel), `Ruler` (dimensions in the ledger), `Mail` (contact), `Expand` (open in lightbox).

| Icon | Glyph |
| --- | --- |
| `ArrowUpRight` | Diagonal with an open corner at the top right |
| `ArrowRight`, `ArrowLeft` | Shaft with a mitred head |
| `ChevronLeft`, `ChevronRight`, `ChevronDown` | Single mitred stroke |
| `Menu` | Three full-width bars at y 7, 12, 17 |
| `Close` | Two diagonals |
| `Plus`, `Minus` | Orthogonal bars |
| `Check` | Short and long stroke |
| `Alert` | Flat triangle, bar and dot |
| `Search` | Circle and a square-capped handle |
| `Bag` | Trapezoid body with an arched handle |
| `Ruler` | Rectangle with four ticks of two lengths |
| `Mail` | Envelope with the flap as a single mitred stroke |
| `Expand` | Four corner brackets |

Rules: no icon inside a button that already has a clear word unless it is the lightbox or strip step; never an icon as an image stand-in; never filled; never coloured clay.

---

## 12. Token map: source names to Teasel

Component class names that already exist keep working; they now resolve to Teasel values. New work uses the role names.

| Existing token or class | Was | Now |
| --- | --- | --- |
| `background` | `#F5F3EF` | Ground `#EAE3D7` |
| `foreground` | `#1A1A1A` | Ink `#2A1F17` |
| `muted`, `muted-foreground` | ink at 70 percent | `#6A5A4C` |
| `border`, `border-strong` | ink at 50 and 70 percent | Hairline 22 percent, strong 60 percent |
| `surface` | `#FFFFFF` | Lamplight `#F4EDE0` (it is used as the light text colour on dark areas) |
| `accent` | `#A89F94` | Fired clay `#B08A72` |
| `footer-background` | `#1A1A1A` | Walnut `#3A2A1F` |
| `cream`, `cream-muted` | `#F5F3EF`, 70 percent | Lamplight, lamplight at 72 percent |
| `chip`, `chip-active`, `chip-text` | translucent grey, `#222`, `#888` | Raised, walnut, ink |
| `font-sans`, `font-tight`, `font-grotesk` | Inter, Inter Tight, Helvetica | Hanken Grotesk |
| `font-display` | Bebas Neue | Fraunces |
| `ease-quiet` | `cubic-bezier(.44,0,.56,1)` | `cubic-bezier(.22,.61,.36,1)` |
| `type-display` 56 / 72 / 96 | Inter 400 | Fraunces 300, fluid 56 to 96 |
| `type-section` 36 / 45 / 56 | Inter 300 | Fraunces 300, fluid 36 to 56 |
| `type-statement` 32 / 40 / 56 uppercase | Helvetica 600 | Fraunces Italic 300, fluid 26 to 40, sentence case |
| `type-label` 16 uppercase | Inter Tight 500 | Hanken 500, 13, +0.08em |
| Radii `rounded-lg` (8), `rounded-2xl` (16) | 8 and 16 px | 2 px |

Source fonts (Inter, Inter Tight, Bebas Neue) are removed from the layout and the CSS.

---

## 13. What changed in code, and what is left for later phases

**Changed in Phase 3:** `app/globals.css` (all tokens, type classes, grid, mat, ledger, skeleton, focus, selection, scrollbar, retimed motion), `app/layout.tsx` (three Teasel faces, matched fallbacks, theme colour), `components/icons/index.tsx` (new), and small contrast and token fixes in components: the filled buttons now use an ink label on clay (the source's light label on the accent fails at 2.68:1), the newsletter error edge uses a token, hard-coded image-frame greys and dark fallbacks use tokens, and the two arrow glyphs after links were removed.

**Left for Phase 6 (components and pages), flagged here so nothing is lost:**

- `MediaCard` still has the source's blur veil plus sliding label hover (a backdrop blur and a translucent veil, which the new rules exclude). It becomes the mat card (9.0) with the 600 ms tone and lift.
- `ArrowLink` still renders the 8 px source arrow after the label; text links become the underline-draw link (9.10), and `ArrowIcon` is retired in favour of `components/icons`.
- `BrandLogo` still sets the old display face in uppercase; it becomes the `type-logo` wordmark once `BRAND.md` gives the final SVG.
- Component classes still use source durations (`duration-300`, `duration-500`, `duration-700`) and sizes (`text-[24px]` and similar); they move to the motion and type tokens during the page builds.
- The paper grain image is supplied in Phase 5 and switched on in one line (section 7).
- Layout metadata text (title, description) still names the source and is owned by Phase 4.
