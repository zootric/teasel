# Revamp plan

**Goal:** turn this faithful copy into an original, award-level furniture brand site in the same quiet, warm, editorial genre (see D-009) that we can list and sell as one of our Originals. It must keep the source's craft, richness and motion while sharing nothing with it.

**Current state:** Stage A is done. Audit in `AUDIT.md`, checklist in `PARITY.md`, decisions in `DECISIONS.md`, baseline tag `source-baseline`. **Stage B runs only on the owner's computer,** with Claude in Chrome and ChatGPT available.

## 1. Agent Gate

Run order is top to bottom. Planning and review use the top model; building uses one tier down, following `/parallel-agents`.

| Agent | Delivers | Runs in |
| --- | --- | --- |
| orchestrator (main thread) | Plan upkeep, assignment, merges, every quality gate, owner communication, DECISIONS.md | All phases |
| research-agent | Stage A audit and parity matrix (done); Phase 2 source-matching captures; Phase 7 side-by-side captures and reviews | A, 2, 7 |
| content-agent | Name long list (10+) and shortlist (3) with clash checks; voice; tagline; all copy to length budgets; product, collection, author and article names; specs and demo prices | 2, 4 |
| design-agent | 3 directions with real images; brand identity (wordmark, favicon set, lockups, brand board); DESIGN.md tokens; card system; layouts per breakpoint | 2, 3, 4 |
| imagery stream (orchestrator in Chrome, prompts drafted by design-agent) | 113+ realistic images generated in ChatGPT, checked at 100% zoom, exported WebP/AVIF; IMAGES.md | 2 (direction samples), 5 |
| web-agent | Build section by section in worktrees: tokens, components, motion re-targeting, SEO, metadata, cleanup, performance, accessibility | 6, 7 |
| 3d-agent | Not needed: the source has no live 3D, WebGL, models or shaders (AUDIT.md section 7). Revisit only if the chosen direction adds a live 3D effect, and record why in DECISIONS.md. | n/a |

**Skills to load in Stage B, if they are installed on the owner's machine:** /brainstorm, /plan-write, /plan-do, /parallel-agents, /worktree, /brand-identity, /design-dna, /design-explore, /design-system, /ui-ux-pro-max, /design-resources, /design-review, /motion-design, /css-native, gsap-core, gsap-scrolltrigger, gsap-timeline, gsap-react, framer-motion, threejs-*, /performance-audit, /seo-audit, /qa, /launch-checklist, /verify-done. None of these were installed in the Stage A cloud container (only `session-start-hook` was). Stage B must check its own skill list first.

**Tools:** Claude in Chrome (ChatGPT image generation, live review), Figma MCP (direction boards, brand board, component specs), Playwright (`scripts/revamp/capture.mjs` for compare captures), Lighthouse and axe-core (gates).

## 2. Stages and gates

```
Stage A (cloud, DONE): Phase 0 setup -> Phase 1 audit -> tag source-baseline -> PLAN.md -> push -> handover
Stage B (local only):
  Preflight: confirm Claude in Chrome + ChatGPT (open ONE ChatGPT tab). If either fails: stop and report.
  Phase 2: names + 3 directions with real generated images  ==> OWNER PICKS name + direction (only approval gate)
  Phase 3 (design system)  ||  Phase 4 (brand identity + copy)      [parallel after approval]
  Phase 5 imagery: starts once palette + final logo files + slot list exist; text/logo images wait for final copy + logo SVGs
  Phase 6 build: section by section as tokens and images land (worktrees per stream)
  Phase 7 quality gates: last, in full, with final assets only
```

### Parallel streams and dependencies (Stage B, after approval)

| Stream | Starts when | Blocks |
| --- | --- | --- |
| S1 Design system (design-agent) | Direction approved | S4 build of components |
| S2 Brand identity: wordmark SVG, favicon set, lockups (design-agent) | Name + direction approved | S3 logo-bearing images, S4 header/footer, OG cards |
| S3 Copy (content-agent) | Name + direction approved | S4 page copy, S5 images with text |
| S5a Imagery, product hero references (orchestrator in Chrome) | Palette (S1) + slot list (exists) | S5b variations |
| S5b Imagery, all other slots (3 to 5 ChatGPT tabs in parallel) | S5a reference approved | S4 per section |
| S5c Images with logo or text (OG cards, any packaging or labels) | Final logo SVG/PNG (S2) + final copy (S3) | S4 SEO and metadata |
| S4 Build (web-agent, one worktree per area: shell, home, shop+product, journal, lookbook+about+contact+404) | Tokens (S1) + first images per area | Phase 7 |
| S6 Gates (research-agent + orchestrator) | All streams merged | Done |

## 3. Phase plan for Stage B

Every phase ends with a commit and push to `main`. Stage files by explicit path, never `git add -A`. A phase with any pending item is not done (No Downgrade rule 9).

### Phase 2: name shortlist and directions (owner approval gate)

1. content-agent: 10+ candidate names. Filter them against the naming criteria (1 to 3 syllables, about 10 letters at most, easy to say and spell, fits furniture and the future, not descriptive, nothing like the source in sound or spelling, works as a wordmark and URL). Run web and app-store clash checks; note the .com status but never buy. Present the best 3 with pronunciation, meaning and clash result.
2. design-agent: 3 distinct directions. Each needs a concept line, palette, brand typography (3 to 4 OFL faces, never Inter by default), card system, the hero plus two key sections (proposed: Shop grid and Product detail) at 1440 and 390, and an image mood.
3. Imagery for directions: generate real images in ChatGPT for every image slot in each direction's hero and two sections (about 8 to 12 images per direction). No placeholders. Draw each shortlisted name as a wordmark in each direction's display face. The logo is **wordmark only** (AUDIT.md section 2), so there is no icon.
4. Put the matching source sections (captured from `source-baseline` with `capture.mjs`) beside each direction.
5. Apply the "different enough" test (no reused composition, card shape or grid arrangement for the same content; the logo shares only its wordmark-only structure) and the "not worse" test (as rich and detailed as the source side by side). Drop any direction that fails.
6. Self-review through every role, then present to the owner and **wait** for one name and one direction. Close the tabs used for rejected options. Record the choice in `DIRECTION.md`.

### Phase 3: design system (design-agent, parallel with Phase 4)

Write `DESIGN.md` and implement it as Tailwind v4 `@theme` tokens in `app/globals.css`, with no hard-coded values in components.
- **Colour roles** (primary, secondary, accent, background, raised and sunken surfaces, text levels, borders, focus, success, warning, error). AA for every text pair in every theme.
- **Type:** a fluid scale with at least the 10+ roles from the quality bar, plus tracking, line height and orphan rules.
- **Space, radius, depth, borders, grid, breakpoints.** Keep the phone, tablet and desktop logic (810 / 1200) unless the direction argues otherwise.
- **Motion tokens:** durations, easings, staggers, and a reduced-motion variant per effect (see the effect list in AUDIT.md section 6).
- **Card variants:** product, collection, feature/material, gallery frame, lookbook tile, article, author, stat or CTA if used, filter chip, buttons and form field. Each needs default, hover, focus-visible, active, loading and empty states, specified for phone, tablet and desktop.

### Phase 4: brand identity and copy (design-agent + content-agent, parallel with Phase 3)

`docs/revamp/BRAND.md` must cover:
- **Name:** final.
- **Logo:** wordmark only, set in the display face with hand-kerning, at most one subtle custom detail, outlined to SVG. Decide the case deliberately and record why.
- **Lockups:** horizontal wordmark, stacked if it suits, and the wordmark letter for icons.
- **Colour versions:** primary, on dark, on light, mono black, mono white.
- **Clear space and minimum sizes.**
- **Files** in `public/brand/` (SVG plus PNG at 1x, 2x and 4x).
- **Favicon set:** favicon.svg, favicon.ico, 16, 32, apple-touch 180, manifest 192 and 512 maskable, all using the wordmark's first letter exactly as set.
- **Logo reveal** for the hero or header in the existing blur-in language.
- **Typography:** faces, roles, weights, sizes, tracking, case rules, tabular figures. OFL or similar only, with the source and licence recorded. Self-host, subset, preload critical faces, `font-display: swap`, and a matched fallback stack.
- **Colour usage** ratio and allowed pairs.
- **Voice:** three adjectives with do and don't examples, and a tagline of 2 to 6 words.
- **All copy** to length budgets (see section 5). Sentence case, no em or en dashes, no arrow glyphs after links, no lorem ipsum.
- **New names:** 9 products, 3 collections, 3 authors and 8 articles. Rewritten specs and realistic demo prices.
- **Brand board** at `docs/revamp/brand-board.png`.

### Phase 5: imagery (orchestrator in Chrome with ChatGPT)

1. Write `docs/revamp/IMAGES.md` from `docs/revamp/slots.json` (113 slots; section 6 below). Add the new subject per slot. **Every product slot must show that product,** which fixes the source's off-brief galleries.
2. Write one shared style block: camera, lens, light, materials, a colour grade from the palette, background treatment and mood. Use it in every prompt. Make the hero product reference first, then the variations.
3. Mockups (OG cards, any packaging or labels) go in one pass with the final design, copy and uploaded logo PNG. Compare the logo in each result with the real files and regenerate on any drift.
4. Ultra-realistic and in focus, with real materials, correct reflections and shadows, and natural hands and skin. Inspect every image at 100% zoom and regenerate any artefact. Use fictional people only, and no real brands. **No image is used twice.**
5. Use 3 to 5 ChatGPT tabs in parallel, only tabs you opened. If you hit usage limits, queue the remaining slots, report it and continue other work. Never fill a slot with a drawn stand-in.
6. Export WebP or AVIF at the slot sizes (2x for retina) with a responsive srcset. Hero files must be under 250 KB. Use new file names, then update IMAGES.md and PARITY.md.

### Phase 6: build (web-agent, worktrees per area)

- Keep the stack: Next.js App Router, Tailwind v4 tokens, and CSS plus small client components for motion. Add GSAP or Framer Motion only if a chosen effect truly needs it, and write down why in DECISIONS.md.
- Rebuild against PARITY.md section by section with real images in place. Re-target every effect (blur-in, reveal, word fill, card hover, nav roll, header theme, gallery loop, lightbox, filters, hovers). Animate transform and opacity only, at 60 fps.
- Responsive in one pass: 375, 390, foldable (690), 768, tablet, desktop and 1920+ frame. Touch targets at least 44 px, a touch equivalent for every hover, and lockup changes per breakpoint.
- States: loading, empty, error and success, plus the 404 page.
- SEO: titles, descriptions, canonical, OG and Twitter per page type, favicon set, manifest, `app/sitemap.ts`, `app/robots.ts`, JSON-LD (Organization, Product, Article, BreadcrumbList).
- Cleanup: delete unused code, assets and fonts. Run the source trace search in PARITY.md and record zero counts. Fix each flaw pattern everywhere.

### Phase 7: quality gates (research-agent + orchestrator)

- **Side by side:** `docs/revamp/compare/` holds source and new captures for every section at 390 and 1440. Source captures come from `git worktree add ../source-baseline source-baseline`, built and served on another port, captured with `capture.mjs`.
- Every quality bar line in AUDIT.md section 10 is met.
- PARITY.md has every row done and zero traces.
- /design-review and /qa on every page and width. Zero console errors and warnings.
- Build, typecheck and lint are clean.
- Lighthouse 90+ in all four categories on mobile and desktop with final assets. LCP under 2.5 s, CLS under 0.1, INP under 200 ms.
- Accessibility: zero axe violations, keyboard and focus, AA contrast, reduced motion.
- The first frame on reload is the real design.
- Run /verify-done and keep the evidence.
- Deliver `LISTING.md` plus `docs/revamp/screenshots/`, and the final report.

## 4. Deliverables checklist

`PLAN.md`, `AUDIT.md`, `PARITY.md` and `DECISIONS.md` are done in Stage A. `DIRECTION.md`, `IMAGES.md`, `compare/`, `BRAND.md`, `brand-board.png`, `public/brand/*`, `DESIGN.md`, `LISTING.md`, `screenshots/` and the revamped site follow in Stage B. The owner note on shipping from a fresh repository or squashed history is in DECISIONS.md, D-004: **ask before doing it.**

## 5. Copy length budgets (from the source layout at 1440)

| Slot | Budget |
| --- | --- |
| Hero side copy | 2 blocks of about 90 to 150 characters (3 to 4 lines at 258 to 275 px) |
| Hero wordmark | 1 word |
| Section headings | 6 to 28 characters (one line at 56 px within about 700 px) |
| Collection intro | About 160 characters |
| Statement | About 150 characters in uppercase, 7 lines at 56 px in about 715 px |
| Materials intro | About 270 characters |
| Material captions | Name of 1 word, plus 2 lines of 30 to 40 characters each |
| Product card label | Name of 8 to 18 characters, uppercase |
| Product detail | Description of 2 paragraphs, 200 to 260 characters each; 4 to 6 dimensions; 3 to 4 materials; lead time of about 100 characters; care of about 200 characters; collection label under 30 characters; price |
| Journal titles | 18 to 50 characters; excerpt 80 to 110 characters; body about 2,000 to 2,800 characters with 3 to 4 H2s, 1 quote, 1 list and 2 images |
| Lookbook tile titles | 7 to 27 characters |
| About | H1 1 to 2 words; intro about 70 characters; lead paragraph about 300 characters; motto about 35 characters; closing heading about 28 characters, plus one line |
| Contact | Two blocks of about 100 and 65 characters, an email, and a 2-word title |
| 404 | Line of about 25 characters, 2 links, a note of about 100 characters |
| Footer | Newsletter heading about 27 characters, body about 90 characters, 6 nav items, copyright line |

## 6. Image slot list (113 slots, from every image the source uses)

Machine-readable copy: `docs/revamp/slots.json`, generated by `scripts/revamp/slots.py`. "Source subject" describes what the source shows today, as a reference for scale and slot purpose only. **New images must be new subjects in the new brand's world,** and every product slot must show its product.

| Slot | Area / section | Purpose | Aspect | Size (px) | Source subject | People | Text or logo in image |
|---|---|---|---|---|---|---|---|
| H-01 | Home / Hero | Full-bleed brand hero behind wordmark | 16:9 (cover, 100svh) | 1440x900 (2560x1440 export) | Dark concrete room, slatted teak armchair on black steel frame, low raking light | no | no |
| H-02 | Home / Statement | Sculptural object beside scroll-fill manifesto | 3:4 | 705x940 | Studio render: black sculpted stool with organic branching legs on pale grey | no | no |
| H-03 | Home / Materials | Material card 1 (wood) | 453:547 | 453x547 | Raw live-edge oak chair, studio white | no | no |
| H-04 | Home / Materials | Material card 2 (metal) | 453:547 | 453x547 | Abstract chrome/steel macro streak on black | no | no |
| H-05 | Home / Materials | Material card 3 (textile) | 453:547 | 453x547 | Folded undyed linen with turned wood rack, warm shadow | no | no |
| H-06 | Home / Styled spaces | Full-bleed lifestyle band behind CTA copy | 16:9 (cover, 100svh) | 1440x900 | Dim living room, rust velvet armchair and ottoman, glowing cube lamp | no | no |
| P-01-M | Product / Oren Mirror | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Leather-strap round mirror above black console, lamp, cactus | no | no |
| P-01-G1 | Product / Oren Mirror | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Round mirror above fireplace, cream living room | no | no |
| P-01-G2 | Product / Oren Mirror | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Leather-strap mirror in dark room with spot lights | no | no |
| P-01-G3 | Product / Oren Mirror | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Small round table mirror on stone base | no | no |
| P-01-G4 | Product / Oren Mirror | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Brass round mirror reflecting pendant lights (watermarked) | no | no |
| P-01-G5 | Product / Oren Mirror | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Back-lit round mirror, olive tree, art | no | no |
| P-01-G6 | Product / Oren Mirror | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Back-lit mirror over blush vanity | no | no |
| P-02-M | Product / Brant Pedestal | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | High-rise living room with marble block table (product not shown) | no | no |
| P-02-G1 | Product / Brant Pedestal | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dark minimalist living room, curved armchair | no | no |
| P-02-G2 | Product / Brant Pedestal | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Mid-century armchair by window | no | no |
| P-02-G3 | Product / Brant Pedestal | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Grey armchair, tripod floor lamp | no | no |
| P-02-G4 | Product / Brant Pedestal | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Beige sofa room with long abstract art | no | no |
| P-02-G5 | Product / Brant Pedestal | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Living room with timber screen shelving | no | no |
| P-02-G6 | Product / Brant Pedestal | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Bright living room with round tables | no | no |
| P-03-M | Product / Noma Tray | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Walnut round table, black spindle chair, mug (product not shown) | no | no |
| P-03-G1 | Product / Noma Tray | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining room with tall windows, bentwood chairs | no | no |
| P-03-G2 | Product / Noma Tray | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Hands carving wood with chisel | yes (hands/maker) | no |
| P-03-G3 | Product / Noma Tray | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Chisels on pale timber | no | no |
| P-03-G4 | Product / Noma Tray | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Maker shaping wood at bench | yes (hands/maker) | no |
| P-03-G5 | Product / Noma Tray | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Mirror reflecting orange dining room | no | no |
| P-03-G6 | Product / Noma Tray | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Glass dining table, stone wall | no | no |
| P-04-M | Product / Lune Side Table | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Living room with round coffee tables and globe pendants (product not shown) | no | no |
| P-04-G1 | Product / Lune Side Table | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Grey armchair, tripod floor lamp | no | no |
| P-04-G2 | Product / Lune Side Table | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | White sofa, leather sling chair, black pendant | no | no |
| P-04-G3 | Product / Lune Side Table | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Concrete loft living room | no | no |
| P-04-G4 | Product / Lune Side Table | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Cognac lounge chairs living room | no | no |
| P-04-G5 | Product / Lune Side Table | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Sculptural lounge chair, cream sofa | no | no |
| P-04-G6 | Product / Lune Side Table | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Cream modular sofa, white cabinetry | no | no |
| P-05-M | Product / Hald Open Shelf | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Living room with timber screen shelving | no | no |
| P-05-G1 | Product / Hald Open Shelf | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Open-plan dining and living, grey sofa | no | no |
| P-05-G2 | Product / Hald Open Shelf | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Sunlit living room, oak sideboard | no | no |
| P-05-G3 | Product / Hald Open Shelf | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Beige living room with botanical art | no | no |
| P-05-G4 | Product / Hald Open Shelf | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Maker planing wood (man, watch) | yes (hands/maker) | no |
| P-05-G5 | Product / Hald Open Shelf | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Workshop interior with benches | no | no |
| P-05-G6 | Product / Hald Open Shelf | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Smiling maker at workshop bench | yes (hands/maker) | no |
| P-06-M | Product / Mira Console | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Hallway: leather-strap mirror, blue cabinet, rattan pendant | no | no |
| P-06-G1 | Product / Mira Console | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Brass round mirror reflecting pendants (watermarked) | no | no |
| P-06-G2 | Product / Mira Console | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Beige sofa room with long art | no | no |
| P-06-G3 | Product / Mira Console | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Back-lit oval mirror with olive branch | no | no |
| P-06-G4 | Product / Mira Console | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Round mirror on grey wall reflecting room | no | no |
| P-06-G5 | Product / Mira Console | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Oval mirror on blush wall | no | no |
| P-06-G6 | Product / Mira Console | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining table with grey chairs, window | no | no |
| P-07-M | Product / Vale Bench | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Studio render: bentwood lounge chair in warm arched niche | no | no |
| P-07-G1 | Product / Vale Bench | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining room, white chairs, striped rug | no | no |
| P-07-G2 | Product / Vale Bench | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Yellow spindle chair in green room | no | no |
| P-07-G3 | Product / Vale Bench | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Floating shelf and oak desk with chair | no | no |
| P-07-G4 | Product / Vale Bench | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining room with linear chandelier | no | no |
| P-07-G5 | Product / Vale Bench | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dark-panelled dining room, globe chandelier | no | no |
| P-07-G6 | Product / Vale Bench | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Sunlit workshop interior | no | no |
| P-08-M | Product / Soren Dining Table | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Rustic table edge and oak chair, hard sunlight, sea glimpse | no | no |
| P-08-G1 | Product / Soren Dining Table | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Oak table, black chairs, rug | no | no |
| P-08-G2 | Product / Soren Dining Table | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining room with pendants, patterned rug | no | no |
| P-08-G3 | Product / Soren Dining Table | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Black dining table by large windows | no | no |
| P-08-G4 | Product / Soren Dining Table | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Dining table by panoramic window | no | no |
| P-08-G5 | Product / Soren Dining Table | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Long dining room with sideboard | no | no |
| P-08-G6 | Product / Soren Dining Table | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Live-edge table, green chairs, prints | no | no |
| P-09-M | Product / Alder Chair | Main shot: shop card, product hero, home/related cards | 570:600 (hero), 335:460 (card) | 570x600 / 335x460 | Oak chair seat and dark table leg in raking light | no | no |
| P-09-G1 | Product / Alder Chair | Gallery strip frame 1 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Spindle-back vintage chair | no | no |
| P-09-G2 | Product / Alder Chair | Gallery strip frame 2 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Bentwood chair below blinds | no | no |
| P-09-G3 | Product / Alder Chair | Gallery strip frame 3 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Plywood chair on lilac studio | no | no |
| P-09-G4 | Product / Alder Chair | Gallery strip frame 4 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Cane armchair, hard sunlight | no | no |
| P-09-G5 | Product / Alder Chair | Gallery strip frame 5 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Plywood chair on yellow studio | no | no |
| P-09-G6 | Product / Alder Chair | Gallery strip frame 6 (lightbox on click) | 373:450 | 373x450 (lightbox 626x860) | Plywood chair on concrete, long shadow | no | no |
| A-01 | About / Workshop | Wide studio-story image under H1 | 1400:845 (phone 37:35) | 1400x845 | Two makers in masks sanding at trestle bench, cluttered workshop | yes (2 makers) | no |
| A-02 | About / Bench | Second wide image under manifesto | 1400:724 (phone 37:35) | 1400x724 | Workbench, shelves of timber logs, hand tools | no | no |
| A-03 | About / Not fast | Full-bleed dark band behind closing line | 16:9 (cover, 100svh) | 1440x900 | Slatted wooden lounge chair on black base, dark room | no | no |
| C-01 | Contact / Hero | Full-bleed hero behind contact copy | 16:9 desktop / tall phone crop | 1440x900 | Man in dark suit and striped tie holding corded phone, warm wall | yes (1 man) | no |
| E-01 | 404 / Hero | Full-bleed atmospheric background | 16:9 (cover) | 1440x900 | Silhouette of a woman in teal fog | yes (silhouette) | no |
| L-01 | Lookbook / Dining | Gallery tile "The Sunday Table" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Black table, wishbone chairs, forest window | no | no |
| L-02 | Lookbook / Dining | Gallery tile "Long Table, Low Light" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Glass table with timber X base, white room | no | no |
| L-03 | Lookbook / Dining | Gallery tile "Morning in the Dining Room" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Grey chairs, live-edge table, window | no | no |
| L-04 | Lookbook / Living | Gallery tile "Wood and Afternoon Light" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Timber screen shelving, sunlit living room | no | no |
| L-05 | Lookbook / Living | Gallery tile "The Reading Corner" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Grey armchair, tripod lamp, plant | no | no |
| L-06 | Lookbook / Living | Gallery tile "A Quiet Living Room" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Beige sofa, botanical art | no | no |
| L-07 | Lookbook / Entryway | Gallery tile "Hallway, Mirror and Console" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Leather-strap mirror, blue cabinet, rattan pendant | no | no |
| L-08 | Lookbook / Entryway | Gallery tile "Reflected Light" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Round mirror on dark wall reflecting room | no | no |
| L-09 | Lookbook / Workshop | Gallery tile "Marking Out" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Hands marking timber with pencil, shavings | yes (hands/maker) | no |
| L-10 | Lookbook / Workshop | Gallery tile "By Hand" (lightbox on click) | 335:460 tile, 626:860 lightbox | 335x460 / 626x860 | Man shaping wood at bench | yes (hands/maker) | no |
| J-01-T | Journal / on-quiet-forms | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Dining room with orange pendants opening to garden | no | no |
| J-01-I1 | Journal / on-quiet-forms | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Oak chair on concrete, long shadow | no | no |
| J-01-I2 | Journal / on-quiet-forms | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Round mirror reflecting orange dining room | no | no |
| J-02-T | Journal / soft-structure | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Taupe living room with long abstract art | no | no |
| J-02-I1 | Journal / soft-structure | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Living room with globe pendants | no | no |
| J-02-I2 | Journal / soft-structure | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | White sofa, leather chair, black pendant | no | no |
| J-03-T | Journal / still-objects | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Round mirror above fireplace | no | no |
| J-03-I1 | Journal / still-objects | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Leather-strap mirror in dark room | no | no |
| J-03-I2 | Journal / still-objects | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | High-rise living room, marble block table | no | no |
| J-04-T | Journal / why-we-make-slowly | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Hands and band saw, black and white | yes (hands) | no |
| J-04-I1 | Journal / why-we-make-slowly | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Hands marking timber, shavings | yes (hands) | no |
| J-04-I2 | Journal / why-we-make-slowly | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Hands carving with chisel | no | no |
| J-05-T | Journal / caring-for-solid-wood | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Dining room, tall windows, bentwood chairs | no | no |
| J-05-I1 | Journal / caring-for-solid-wood | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Oak table, black chairs | no | no |
| J-05-I2 | Journal / caring-for-solid-wood | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Chisels on timber | no | no |
| J-06-T | Journal / living-with-fewer-things | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Dark minimalist living room, curved armchair | no | no |
| J-06-I1 | Journal / living-with-fewer-things | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Open-plan dining and living | no | no |
| J-06-I2 | Journal / living-with-fewer-things | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Mid-century armchair by window | no | no |
| J-07-T | Journal / making-the-alder-chair | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Maker planing wood (man, watch) | yes (hands) | no |
| J-07-I1 | Journal / making-the-alder-chair | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Wall of hand tools | no | no |
| J-07-I2 | Journal / making-the-alder-chair | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Hands and band saw, black and white | yes (hands) | no |
| J-08-T | Journal / styling-an-entryway | Index row image and related-article card | 510:340 (card 453:450) | 510x340 | Back-lit oval mirror with olive branch | no | no |
| J-08-I1 | Journal / styling-an-entryway | Inline article image 1 | 16:9 or 4:5 (natural) | 800 wide | Hallway, strap mirror, rattan pendant | no | no |
| J-08-I2 | Journal / styling-an-entryway | Inline article image 2 | 2:3 or 16:9 (natural) | 800 wide | Brass mirror reflecting pendants (watermarked) | no | no |
| T-01 | Journal / Author | Author portrait (Founder & lead designer) | 1:1 | 100x100 (export 400x400) | Studio portrait, moody low-key light | yes (portrait, fictional) | no |
| T-02 | Journal / Author | Author portrait (Head of workshop) | 1:1 | 100x100 (export 400x400) | Studio portrait, moody low-key light | yes (portrait, fictional) | no |
| T-03 | Journal / Author | Author portrait (Studio & client care) | 1:1 | 100x100 (export 400x400) | Studio portrait, moody low-key light | yes (portrait, fictional) | no |
| F-01 | Global / Footer | Newsletter image beside footer nav | 570:350 | 570x350 | Man seated on tan leather sofa, single pendant, white room (watermarked) | yes (1 man) | no |
| S-01 | Global / Social | Open Graph / Twitter card | 1200:630 | 1200x630 | Brand social card (source file is a carry-over) | no | yes (logo + tagline) |

## 7. Open questions for the owner (answer at the Phase 2 gate)

1. **Product category scope:** keep 9 furniture and object pieces (mirror, pedestal, tray, side table, shelf, console, bench, table, chair), or change the mix to suit the futuristic direction?
2. **Cart:** keep "made to order, enquire" (no cart), or add a working demo cart and checkout UI for the listing? This changes scope and states.
3. **Product enquiry:** mailto only (as now), or an on-page enquiry form posting to the existing webhook pattern?
4. **Theme:** single light theme as now, or add a dark theme? (It adds an AA check per pair.)
5. **Domain for demo copy and email:** pick one only after the name is chosen. Never buy anything.
6. **Listing target:** which marketplace or format the Original is sold in (it affects LISTING.md and the screenshot sizes).
7. **History:** may Stage B ship the sold version from a fresh repository, or squash the history, once it is done? (No action without explicit approval.)
