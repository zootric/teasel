# Direction: Teasel in Umber

Picked by the owner on 2026-12-14. The name was delegated to Claude (D-015); the direction is the owner's pick (D-016). Rejected options (Bleached, Sunstone, Kestin, Oskel) are closed. The board is `directions/board-b.html`.

## Concept

A working studio at the end of the day. Low sun, walnut and linen, a dark warm frame around a light reading ground. Quiet, warm, editorial: the same genre as the source, a new skin.

## Locked spec

| Item | Spec |
| --- | --- |
| Name | Teasel. Wordmark lowercase `teasel`, Fraunces at 400, soft optical size, tight tracking, hand-kerned |
| Tagline (working) | Made slowly, to stay. Final in BRAND.md |
| Ground | Oatmeal `#EAE3D7` |
| Raised surface (mats) | `#E1D8C9` |
| Ink | Walnut black `#2A1F17`, muted `#6A5A4C` |
| Accent | Fired clay `#B08A72`, button fill and the active filter only. Labels on it are walnut black (5.15:1). See D-017 for why not rust and not the softer clay |
| Dark band | Walnut `#3A2A1F` for the header bar over the hero and the footer. Every other dark area is a photograph |
| Display | Fraunces 300, soft; statement in Fraunces italic |
| Text | Hanken Grotesk 400 and 500 |
| Figures and specs | Fragment Mono, tabular, dotted leaders in the spec ledger |
| Cards | Mat frame: image inside a 12 px mat of the raised surface, 2 px outer radius, name and price inside the mat. Hover: mat one step darker, image lifts 4 px. Touch: static |
| Home hero | Dark warm full-bleed room in low sun, walnut nav bar, wordmark and copy in a single narrow column on the shaded side |
| Shop grid | 4 columns at 1440 in equal mats, first row opens on a wide two-column feature card; 2 on tablet, 1 on phone |
| Product page | Large matted image, ledger column (dimensions with dotted leaders, materials, lead time, care), price above the enquiry button |
| Lookbook | Two-height rhythm of matted tiles; chips are oatmeal tabs that turn walnut when active |
| Collection | Common Ground, 9 pieces, unchanged (COLLECTION.md) |

## Realism standard for every image (owner, 2026-12-14)

The owner judged the direction samples as reading AI-made. Every Phase 5 image must read as a real photograph by a furniture photographer, at 100% zoom. An image that fails any line is regenerated, never kept.

1. **Camera language in every prompt:** a named camera class and lens (for example a medium-format digital back with an 80 mm lens, or a full-frame body with a 50 mm or 90 mm tilt-shift), the aperture, a real light source and time of day. Product shots at f/8 to f/11 so everything is sharp.
2. **Material truth:** visible wood grain and pores with growth rings that run correctly across end grain, oil finish sheen that varies, linen slub and loose fibres, wool pilling, limestone fossils and pits, patinated bronze with uneven tone, plaster trowel marks. Joints are physically possible and match the COLLECTION.md specs.
3. **Imperfection:** dust in the light, a faint scuff on the floor, a crease in the linen, slightly uneven stacks of books, real wear at touch points. Nothing too clean, too symmetrical or too smooth.
4. **Light physics:** one motivated key light, correct contact shadows, soft bounce from the floor, highlights that clip only where real sun would.
5. **Banned AI tells:** plastic or waxy surfaces, mushy grain, melted or doubled legs, warped straight lines, impossible joinery, over-saturated orange grade, glow or bloom, painterly texture, generic floating props, text or logos, uniform fake bokeh.
6. **Grade:** neutral and true, from the palette above, with true blacks in shadows. Never an orange filter over everything.
7. **Review:** each image is checked at 100% for every line above and logged pass or reject in IMAGES.md with the reason.

## Studio-level execution for the whole site (owner, 2026-12-14)

Every page, card, icon, background, alignment and layout is built to the level of a studio portfolio piece, not a template.

- **Grid and alignment:** one 12-column grid per breakpoint, every element snapped to it; text baselines and image edges line up across neighbouring blocks; optical alignment for the wordmark, quotes and numerals.
- **Type:** real typographic detail: hanging punctuation in quotes, true italics, old-style figures in running text and tabular figures in specs and prices, measured line lengths (55 to 75 characters), no orphans or widows, balanced headings.
- **Cards:** the mat-frame system in every card type, with all states designed (default, hover, focus, active, loading skeleton, empty).
- **Icons:** one custom icon set drawn for Teasel on a 24 px grid, 1.5 px strokes with square caps to match Hanken Grotesk, used sparingly. Never a stock outline set as shipped.
- **Backgrounds:** the oatmeal ground carries a very fine paper grain (a real scanned texture, under 3% visible); sections alternate between ground, raised mat and photograph so no two neighbours repeat.
- **Details:** custom focus rings, custom selection colour, custom scrollbar on desktop, styled form fields, a designed 404 and empty states, and a first frame on reload that is the real design.
- **Motion:** the existing blur-in, reveal, word fill and gallery language, re-timed slower and softer to suit Umber; transform and opacity only.

## Open questions decided by Claude (brief: decide everything except name, direction, money, legal, history)

See D-018 in DECISIONS.md. Only the shipping history question waits for the owner.
