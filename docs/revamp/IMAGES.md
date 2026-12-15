# IMAGES: Teasel image production sheet (Phase 5)

Internal working document. It names the source slot groups on purpose and must not ship in the sold version. Every prompt below is ready to paste into ChatGPT image generation. Follow DIRECTION.md, section "Realism standard for every image", word for word: every image is checked at 100 percent zoom and regenerated if any line fails. No dashes or arrow glyphs appear in any prompt.

## 1. How to run it

1. Open ChatGPT in Chrome. Clear the composer first (cmd+a, Delete): a hidden draft can merge into the prompt. Temporary chats cannot generate images.
2. One chat per product piece (P-01 to P-09). Paste the main shot prompt, review, regenerate until it passes. The approved main shot is the reference for that piece: keep generating its six gallery frames in the same chat. Add the line "Generate one more image in this chat" only if a frame drifts.
3. After all nine mains pass, open fresh chats for home, lookbook and journal frames and attach the relevant approved main shots (up to three per chat) as reference images, because those slots show several pieces.
4. Save each image by fetching the `img[alt^="Generated image"]` blob and clicking a download link, then move it out of ~/Downloads. Never pick the last `img` on the page.
5. At 100 percent zoom check: grain and pores, joint geometry against the spec in the prompt (count tenons, wedges, pegs, grooves), contact shadows, straight lines, no text or logo, no glow, no orange cast. Log the result in the tracker (section 6).
6. Crop only after review, using the crop line per slot. All frames are generated at ChatGPT sizes (1024x1536, 1536x1024 or 1024x1024) and cropped to the slot ratio, then exported WebP or AVIF at slot size and 2x. No image is used twice.

## 2. Source slot group to Teasel piece

COPY.md and COLLECTION.md do not define this mapping, so it is **by order**. The shop shows nine pieces in COLLECTION.md order (summary table), and the source shows nine in its own order, so slot group P-nn is piece nn. Mapping by function would leave the mirror and the tray without a counterpart, so it is not used.

| Slot group | Source product | Teasel piece | Type | Label |
| --- | --- | --- | --- | --- |
| P-01 | Oren Mirror | Fallow Table | Dining table | No. 1 · Gathering |
| P-02 | Brant Pedestal | Tansy Chair | Dining chair | No. 1 · Gathering |
| P-03 | Noma Tray | Wren Board | Serving board | No. 1 · Gathering |
| P-04 | Lune Side Table | Hollin Shelf | Open shelf | No. 2 · Resting |
| P-05 | Hald Open Shelf | Bramble Table | Side table | No. 2 · Resting |
| P-06 | Mira Console | Moor Stool | Footstool | No. 2 · Resting |
| P-07 | Vale Bench | Furrow Bench | Bench | No. 3 · Arriving |
| P-08 | Soren Dining Table | Verge Console | Console | No. 3 · Arriving |
| P-09 | Alder Chair | Linnet Rail | Wall peg rail | No. 3 · Arriving |

Source-slot matching notes: the Journal slots J-01 to J-08 map to the eight notes in COPY.md index order (newest first): J-01 Joints you can see, J-02 How to look after oiled wood, J-03 A hallway that says you are home, J-04 Stone, bronze and the shadow between, J-05 Eight weeks, one table, J-06 Making a soft corner of any room, J-07 Caring for linen, wool and bronze, J-08 Three timbers, and why only three. Lookbook L-01 to L-10 follow the tile order in COPY.md section 5.1. T-01 to T-03 are Maren Vell, Dov Anselm and Imogen Rask in order.

## 3. Shared style block

Every prompt below already ends with this block pasted in full. Keep it identical across all 113 prompts so the set reads as one photographer's work. It is repeated here once for reference and review.

```text
STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

Rules that apply to every prompt:

- Every prompt starts with "Generate one image." and names the size. ChatGPT may ignore the size, in which case crop to the stated ratio after.
- Every Teasel piece shown is restated with its exact numeric form spec from COLLECTION.md (copied, with the shooting notes removed). If the model drifts on a joint, regenerate: do not accept near enough. Known drifts from Phase 2: the Verge drawer ran full width (must be 96 cm of 150 cm), the Furrow Bench panels sat at the ends (must be 15 cm in), and the Hollin top shelf sat below the top of the end boards (must be flush).
- Generic furniture words pull the model to design icons. Prompts name each piece by its own spec and signature detail, and the armchair in L-06 and E-01 is written as a plain generic form on purpose.
- People are fictional. Hands and feet are real-looking: creases, nicks, nails, sleeves. Faces appear only in the three author portraits and the two makers in A-01.
- Text or logo: only S-01 (needs the final logo PNG). Wherever a tin, book or letter appears the prompt says unlabelled, no lettering.

## 4. Generation order

| Step | What | Slots | Chat |
| --- | --- | --- | --- |
| 1 | The nine main shots, one per piece, in COLLECTION.md order | P-01-M to P-09-M | One new chat per piece |
| 2 | The six gallery frames per piece, after its main passes | P-01-G1 to P-09-G6 (54) | Same chat as that piece's main |
| 3 | Home | H-01 to H-06 | New chat, attach the Fallow, Tansy, Moor and Hollin mains |
| 4 | Lookbook | L-01 to L-10 | New chat per room: table (L-01 to L-03), corner (L-04 to L-06), door (L-07, L-08), bench (L-09, L-10) |
| 5 | Journal | J-01-T to J-08-I2 (24) | New chat per note, attach the mains for the pieces it shows |
| 6 | Authors | T-01 to T-03 | One chat, three portraits, no reference images |
| 7 | Other | A-01 to A-03, C-01, E-01, F-01, then S-01 last | S-01 waits for the final logo PNG |

## 5. Counts

| Area | Slots |
| --- | --- |
| Home | 6 |
| Product | 63 |
| About | 3 |
| Contact | 1 |
| 404 | 1 |
| Lookbook | 10 |
| Journal | 24 |
| Authors | 3 |
| Footer | 1 |
| Social | 1 |
| **Total** | **113** |

Product slots: 9 mains and 54 gallery frames. Slots that need the final logo PNG: S-01. Slots with a face: T-01, T-02, T-03, A-01 (two makers) and E-01 (a tiny figure from behind).

## 6. Review tracker

Status values: todo, generated, pass, reject (with the reason). File is the saved path under `docs/revamp/images/` once generated.

| Order | ID | Area | ChatGPT size | Status | File | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | P-01-M | Product | 1024x1536 portrait | pass | masters/p5-fallow-main.png |  |
| 2 | P-02-M | Product | 1024x1536 portrait | pass | masters/p5-tansy-main.png |  |
| 3 | P-03-M | Product | 1024x1536 portrait | pass | masters/p5-wren-main.png |  |
| 4 | P-04-M | Product | 1024x1536 portrait | pass | masters/p5-hollin-main.png |  |
| 5 | P-05-M | Product | 1024x1536 portrait | pass | masters/p5-bramble-main.png | cup came out wood, not stoneware; minor |
| 6 | P-06-M | Product | 1024x1536 portrait | pass | masters/p5-moor-main.png |  |
| 7 | P-07-M | Product | 1024x1536 portrait | pass | masters/p5-furrow-main-v2.png | v2 accepted: panels inset with visible overhang |
| 8 | P-08-M | Product | 1024x1536 portrait | pass | masters/p5-verge-main-v2.png | v2 accepted: centred drawer with bronze pull line; adjust copy to match |
| 9 | P-09-M | Product | 1024x1536 portrait | pass | masters/p5-linnet-main.png | pegs read straight with bronze ends; acceptable |
| 10 | P-01-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G1.png |  |
| 11 | P-01-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G2.png |  |
| 12 | P-01-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G3.png |  |
| 13 | P-01-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G4.png |  |
| 14 | P-01-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G5.png |  |
| 15 | P-01-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-01-G6.png |  |
| 16 | P-02-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G1.png |  |
| 17 | P-02-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G2.png |  |
| 18 | P-02-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G3.png |  |
| 19 | P-02-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G4.png |  |
| 20 | P-02-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G5.png |  |
| 21 | P-02-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-02-G6.png |  |
| 22 | P-03-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G1.png | shows the board hanging on the peg rail |
| 23 | P-03-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G2.png |  |
| 24 | P-03-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G3.png |  |
| 25 | P-03-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G4.png |  |
| 26 | P-03-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G5.png |  |
| 27 | P-03-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-03-G6.png |  |
| 28 | P-04-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G1.png |  |
| 29 | P-04-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G2.png |  |
| 30 | P-04-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G3.png |  |
| 31 | P-04-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G4.png |  |
| 32 | P-04-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G5.png |  |
| 33 | P-04-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-04-G6.png |  |
| 34 | P-05-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G1.png |  |
| 35 | P-05-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G2.png |  |
| 36 | P-05-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G3.png |  |
| 37 | P-05-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G4.png |  |
| 38 | P-05-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G5.png |  |
| 39 | P-05-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-05-G6.png |  |
| 40 | P-06-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G1.png |  |
| 41 | P-06-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G2.png |  |
| 42 | P-06-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G3.png |  |
| 43 | P-06-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G4.png |  |
| 44 | P-06-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G5.png |  |
| 45 | P-06-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-06-G6.png |  |
| 46 | P-07-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G1.png |  |
| 47 | P-07-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G2.png |  |
| 48 | P-07-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G3.png |  |
| 49 | P-07-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G4.png | end panel windows faint at this distance; accepted |
| 50 | P-07-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G5.png |  |
| 51 | P-07-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-07-G6.png |  |
| 52 | P-08-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G1.png |  |
| 53 | P-08-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G2.png |  |
| 54 | P-08-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G3.png |  |
| 55 | P-08-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G4.png |  |
| 56 | P-08-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G5.png |  |
| 57 | P-08-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-08-G6.png |  |
| 58 | P-09-G1 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G1.png |  |
| 59 | P-09-G2 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G2.png |  |
| 60 | P-09-G3 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G3.png |  |
| 61 | P-09-G4 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G4.png |  |
| 62 | P-09-G5 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G5.png |  |
| 63 | P-09-G6 | Product | 1024x1536 portrait | pass | masters/p5-P-09-G6.png |  |
| 64 | H-01 | Home | 1536x1024 landscape | pass | masters/p5-H-01-v4.png | fourth take (v4): table in the centre third, both side thirds clear for the two hero copy blocks; v3 in masters/alt |
| 65 | H-02 | Home | 1024x1536 portrait | pass | masters/p5-H-02.png |  |
| 66 | H-03 | Home | 1024x1536 portrait | pass | masters/p5-H-03.png |  |
| 67 | H-04 | Home | 1024x1536 portrait | pass | masters/p5-H-04.png | second take; take 1 had a glassy loop artifact (masters/alt) |
| 68 | H-05 | Home | 1024x1536 portrait | pass | masters/p5-H-05.png |  |
| 69 | H-06 | Home | 1536x1024 landscape | pass | masters/p5-H-06.png | Hollin tusk tenons and Moor Stool match spec |
| 70 | L-01 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-01.png | |
| 71 | L-02 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-02.png |  |
| 72 | L-03 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-03.png |  |
| 73 | L-04 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-04.png |  |
| 74 | L-05 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-05.png |  |
| 75 | L-06 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-06.png |  |
| 76 | L-07 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-07-v2.png | second take; take 1 drew the bench without its end windows (masters/alt) |
| 77 | L-08 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-08.png |  |
| 78 | L-09 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-09.png |  |
| 79 | L-10 | Lookbook | 1024x1536 portrait | pass | masters/p5-L-10.png |  |
| 80 | J-01-T | Journal | 1536x1024 landscape | pass | masters/p5-J-01-T.png |  |
| 81 | J-01-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-01-I1.png |  |
| 82 | J-01-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-01-I2.png |  |
| 83 | J-02-T | Journal | 1536x1024 landscape | pass | masters/p5-J-02-T.png |  |
| 84 | J-02-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-02-I1.png |  |
| 85 | J-02-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-02-I2.png |  |
| 86 | J-03-T | Journal | 1536x1024 landscape | pass | masters/p5-J-03-T.png | sent in a fresh chat with both full specs |
| 87 | J-03-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-03-I1.png |  |
| 88 | J-03-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-03-I2.png |  |
| 89 | J-04-T | Journal | 1536x1024 landscape | pass | masters/p5-J-04-T.png |  |
| 90 | J-04-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-04-I1.png |  |
| 91 | J-04-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-04-I2.png |  |
| 92 | J-05-T | Journal | 1536x1024 landscape | pass | masters/p5-J-05-T.png |  |
| 93 | J-05-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-05-I1.png |  |
| 94 | J-05-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-05-I2.png |  |
| 95 | J-06-T | Journal | 1536x1024 landscape | pass | masters/p5-J-06-T.png |  |
| 96 | J-06-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-06-I1.png | Bramble chat; full Hollin and Moor specs |
| 97 | J-06-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-06-I2.png |  |
| 98 | J-07-T | Journal | 1536x1024 landscape | pass | masters/p5-J-07-T.png |  |
| 99 | J-07-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-07-I1.png |  |
| 100 | J-07-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-07-I2.png |  |
| 101 | J-08-T | Journal | 1536x1024 landscape | pass | masters/p5-J-08-T.png |  |
| 102 | J-08-I1 | Journal | 1536x1024 landscape | pass | masters/p5-J-08-I1.png |  |
| 103 | J-08-I2 | Journal | 1024x1536 portrait | pass | masters/p5-J-08-I2.png |  |
| 104 | T-01 | Authors | 1024x1024 square | pass | masters/p5-T-01.png |  |
| 105 | T-02 | Authors | 1024x1024 square | pass | masters/p5-T-02.png |  |
| 106 | T-03 | Authors | 1024x1024 square | pass | masters/p5-T-03.png |  |
| 107 | A-01 | About | 1536x1024 landscape | pass | masters/p5-A-01.png |  |
| 108 | A-02 | About | 1536x1024 landscape | pass | masters/p5-A-02.png |  |
| 109 | A-03 | About | 1536x1024 landscape | pass | masters/p5-A-03.png |  |
| 110 | C-01 | Contact | 1536x1024 landscape | pass | masters/p5-C-01.png |  |
| 111 | E-01 | 404 | 1536x1024 landscape | pass | masters/p5-E-01.png |  |
| 112 | F-01 | Footer | 1536x1024 landscape | pass | masters/p5-F-01.png |  |
| 113 | S-01 | Social | 1536x1024 landscape | pass | masters/p5-S-01.png | photo only; real wordmark set locally on the floor, exported as images/brand/og.jpg 1200x630 |

## 7. Slot prompts

Each entry lists the slot, the new subject, the ChatGPT size and crop, the people note, and the paste-ready prompt.

### P-01-M

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Fallow Table, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a dining room with one tall window on the left, oatmeal plaster walls, smoked oak floor: Fallow Table, clean three-quarter view from one short end, the camera at table height plus 30 cm, straight on to the near trestle end, the full 220 cm length running away to the right. The top is bare apart from one rust stoneware jug of dried grasses at the far end. No chairs. Low sun from the left window rakes across the three-board top.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-M

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Tansy Chair, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a dining room with oatmeal plaster walls, smoked oak floor and a tall window on the right: Tansy Chair, clean three-quarter view from front left at seat height plus 40 cm, standing alone on the smoked oak floor a metre from a plaster wall, no seat pad, nothing on the seat. Low sun from the right reaches the dished seat and the bowed back rail.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-M

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Wren Board, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a kitchen table in a room with oatmeal plaster and smoked oak floor: Wren Board, flat on a pale undyed linen cloth on a scrubbed table, seen from a 45 degree high three-quarter view, whole board in frame with its handle toward the lower left and the linen loop lying in a curve. On the 34 cm body: half a sourdough loaf, three figs and a wedge of cheese, leaving most of the grain visible. Low sun rakes along the grain.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-M

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Hollin Shelf, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a living room with oatmeal plaster walls, smoked oak floor and a tall window on the left: Hollin Shelf, clean three-quarter view from front right, standing a few centimetres off a plaster wall, no back panel so plaster shows through. Lower shelf holds a short uneven stack of linen-bound books, the 70 cm shelf a rust stoneware jug with dried grasses, the upper shelves nearly bare. The whole 150 cm height is in frame with floor visible. Low sun from the left passes through the shelf and throws four slatted shadows on the floor.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-M

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Bramble Table, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a living room with oatmeal plaster, smoked oak floor and the arm of an undyed oatmeal wool sofa at the edge of frame: Bramble Table, clean three-quarter view from front left, camera at the height of the top plus 25 cm, standing against a plaster wall. The limestone top is bare except for one closed linen-bound book. The 4 mm shadow gap all the way round under the stone is clearly visible. Low sun from the left.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-M

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Moor Stool, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a living room with oatmeal plaster walls and a smoked oak floor: Moor Stool, clean three-quarter view from front left at a camera height of 70 cm, standing on the smoked oak floor beside a plaster wall, nothing on it. The crowned linen pad sits in the walnut frame with its 3 mm shadow gap and visible stitched seam. Low sun from the right.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-M

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Furrow Bench, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a narrow entry hall with oatmeal plaster, smoked oak floor and a window to the left: Furrow Bench, clean three-quarter view from front left, camera at 90 cm height, against a plaster wall under a window. The three shallow grooves along the seat catch raking low sun, the windowed end panels are clear, nothing on the seat. Floor visible all round.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-M

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Verge Console, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a narrow hall with oatmeal plaster, smoked oak floor and a window at the end: Verge Console, clean three-quarter view from front left at 90 cm height, against a plaster wall. On the top: a small rust stoneware lamp base with an undyed linen shade, a shallow rust stoneware bowl and a linen-bound book, arranged lightly. The drawer is closed and the grain running unbroken from top to drawer front is clear. Low sun from the window at the end.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-M

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 570:600 (hero), 335:460 (card), 570x600 / 335x460
- **New subject:** Linnet Rail, clean three-quarter main shot in its room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Hero 570:600: keep full width, crop to the central 1078 px of height. Card 335:460: keep full width, crop to 1024x1406 centred. Keep the whole piece inside the central 70 percent of the frame height so both crops hold it.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a hall with a plaster wall, smoked oak floor and a window at the left: Linnet Rail, front three-quarter view from 2 m, hung at shoulder height on a plaster wall. A grey wool coat hangs from the second peg and an oatmeal linen bag from the fourth, the other three pegs bare so all bronze caps show. No fixings visible on the face. Low sun from the left.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G1

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, in-room, different angle.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Side elevation straight on to the near trestle end: the 4 degree outward lean of the two legs, the 9 cm bearer under the top and the walnut wedge on the 1 cm proud stretcher tenon, floor boards visible, in the same dining room.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G2

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close top-down detail of one wedge: the dark walnut wedge (3 cm tall, tapered) driven across the stretcher tenon end, 1 cm proud of the oak trestle leg, oak ray fleck and open pores sharp around it, a few motes of dust on the oil.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G3

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a loaf of bread on a folded oatmeal linen cloth, a rust stoneware bowl and two stoneware cups placed on the three-board top, seen from a high three-quarter angle along the length, so the grain running the full length reads. Hands set the bread down.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G4

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: two Tansy Chairs on the near long side, one pulled out 30 cm, seen from a low three-quarter angle along the length of the table, plaster wall and window behind, one stoneware cup on the table.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G5

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, edge and material detail.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close low-angle profile of the table edge and one corner at table height: the 35 degree underside bevel 2.5 cm wide leaving a 1.5 cm visible edge, the 6 mm corner radius and 2 mm eased top arris, oak ray fleck sharp, light skimming the top.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-01-G6

- **Area and section:** Product / Oren Mirror (source product: Oren Mirror, now Fallow Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Fallow Table, low angle, foot.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Floor-level view of one trestle foot: the leg bottom meeting the smoked oak floorboards at its outward lean, a felt-lined glide just visible, the lower stretcher at 22 cm above the floor with its wedge in the background, a faint floor scuff.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G1

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, in-room, different angle.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Pure side profile of the chair, camera at seat height: the 8 degree rake of the rear legs, the 8 mm dish in the seat, the rolled front edge, the 21 cm open gap above the seat, in the same room against the plaster wall.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G2

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, different angle, back.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Three-quarter view from behind and above: the bowed back rail 11 cm tall seen from the convex outer side, the two walnut plugs on the outer faces of the rear legs at 71.5 cm, the underside of the seat and the four side rails with no stretchers.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G3

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of one 12 mm square walnut plug set in the outer face of an ash rear leg at 71.5 cm, the surrounding cathedral grain and fine pores sharp, the faintest shadow line round the plug, a speck of dust.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G4

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a hand with two fingers on the top of the back rail pulling the chair back from a plaster wall, the chair moving only a few centimetres, nothing else in frame, no face.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G5

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, seat and optional pad.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down three-quarter of the seat with the round felted moss wool pad (#5F6B4B, 38 cm across, 1 cm thick) sitting on the ash seat dish, showing the 44 cm front width tapering to 38 cm at the back, front corners and rolled edge, floor boards below.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown here with a round felted moss wool pad on the seat. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-02-G6

- **Area and section:** Product / Brant Pedestal (source product: Brant Pedestal, now Tansy Chair)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Tansy Chair, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: two Tansy Chairs tucked in at the near long edge of a Fallow Table, a Wren Board with bread between them, seen from a low three-quarter angle across the room, low sun on both.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G1

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: the board hanging by its linen loop from a walnut peg of a Linnet Rail on a plaster wall, seen straight on at eye level, hanging 12 cm clear of the wall, a rust stoneware jug on a shelf edge below.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G2

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of the handle tip: the 1.2 cm hole 2.5 cm from the tip, the 4 mm oatmeal linen cord with one hand-tied overhand knot, loose linen fibres and slub sharp, walnut straight grain with fine darker streaks.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G3

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, in use, hands, second piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a hand tearing the half loaf on the board while a small knife rests across a fig, board on a Fallow Table top, seen from above and slightly behind the hands.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G4

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, edge and end-grain detail.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The board stood on its long edge against a plaster wall, camera low and from the side, showing the 2.2 cm thickness, the 3 mm underside chamfer that makes it seem to float, the tapered handle only 1.4 cm thick, and the end grain with correct growth rings.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G5

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, different angle, overhead.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down flat lay, whole board centred with the tapered handle at the bottom: three small stoneware bowls beside it, no food on the board itself, a folded linen napkin, so the clean planed face and the long straight grain are the subject.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-03-G6

- **Area and section:** Product / Noma Tray (source product: Noma Tray, now Wren Board)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Wren Board, second teasel piece, in-room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a living room: the board resting on the honed limestone top of a Bramble Table beside a sofa arm in undyed wool, a cup and two figs on it, low sun from the left, seen from a three-quarter angle.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G1

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, different angle, joinery stack.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Side view at 90 degrees to the wall, camera at mid height: the stack of four tenon ends proud of the end board, each crossed by a dark walnut wedge, the two 5 cm feet of the 4 cm by 22 cm notch, the shelf depth of 28 cm inside the 32 cm end board.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G2

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of one through-tenon end, 2.5 cm by 18 cm, standing 1 cm proud on the outside of the ash end board with its single walnut wedge (1.2 cm thick, tapered, about 7 cm long) in the horizontal slot, cathedral grain sharp.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G3

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, in-room, front elevation.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Straight-on front elevation of the empty-looking shelf with only five linen-bound books and a bundle of dried grasses, strong low sun through the open sides, four crisp shelf lines and the square top flush with the end boards.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G4

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a hand sliding a linen-bound book onto the 70 cm shelf, the other hand steadying the end board, a loose stack beside it, seen from a three-quarter angle, upper body cropped out.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G5

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, second teasel pieces.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With second pieces: a Moor Stool and a Bramble Table at the foot of the shelf on the smoked oak floor, seen from across the room at a low angle, low sun lighting all three, a wool throw over the stool pad edge.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-04-G6

- **Area and section:** Product / Lune Side Table (source product: Lune Side Table, now Hollin Shelf)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Hollin Shelf, low angle, foot detail.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Floor-level close view of the two notched feet: the 4 cm tall by 22 cm wide notch cut in the bottom of the end board, the 5 cm feet meeting the smoked oak boards, a faint floor scuff, the lowest shelf above.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G1

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of one corner: the 2 cm radius corner of the limestone slab, the 3 mm eased arris, the 5 mm underside chamfer, the 4 mm shadow gap and one patinated bronze pin (8 mm across, 4 mm tall) between stone and ash apron, fossil flecks sharp.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G2

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, different angle, overhead.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down on the limestone top: a rust stoneware cup, a closed linen-bound book and the base of a small ceramic lamp, the fine darker fossil flecks and the matte honed surface sharp, the ash frame just visible below the edge on two sides.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G3

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, in-room, side elevation.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Side elevation at top height: the four legs 3 cm square tapering on all four faces to 2 cm at the floor, the 3 cm apron flush with the leg faces, the stone resting above on the pins, a floor board scuff, plaster wall behind.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G4

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a hand setting down a rust stoneware cup on the stone, a sofa arm in undyed oatmeal wool at the left, seen from a low three-quarter angle, only wrist and cuff visible.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

People: Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G5

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: the Moor Stool beside the table at the end of a sofa, a lamp on the stone, seen from across the room at a low angle, low sun from the left.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-05-G6

- **Area and section:** Product / Hald Open Shelf (source product: Hald Open Shelf, now Bramble Table)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Bramble Table, material detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close view of one leg and apron joint on the ash frame: leg tapering to 2 cm at the floor, 3 cm apron rails flush, the mortise and tenon seam crisp with hidden tenon end, cathedral grain vertical in the leg, the oiled sheen uneven.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G1

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, different angle, overhead.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down view: the 50 by 38 cm rectangular walnut frame, the four round leg ends 4 cm across finishing flush at the corners as end-grain discs, the 42 by 30 cm linen pad crowned 4 cm, the shadow gap all the way round.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G2

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, material detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close detail of the pad edge: the 6 mm piped edge in oatmeal linen turned under, the single hand-stitched seam along the lower edge, linen slub and a small crease, the walnut frame rail beside it with straight grain.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G3

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, in use, feet.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Feet only, no face: adult feet in thick undyed wool socks with a darned heel, the hems of dark linen trousers; real creases in the sock.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: feet in thick undyed wool socks resting on the pad, ankles crossed, the leg of a plain upholstered armchair in oatmeal wool at the left edge, plaster wall behind, seen from a low three-quarter angle.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

People: Feet only, no face: adult feet in thick undyed wool socks with a darned heel, the hems of dark linen trousers; real creases in the sock.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G4

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: the stool tucked beside a Bramble Table at the end of a sofa, low sun, seen across the room from a low angle, a cup on the limestone.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G5

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of one round leg end finishing flush with the top of the frame: the 4 cm walnut end-grain disc with correct concentric growth rings and tiny checks, the rounded 1.5 cm frame corner beside it, hardwax oil sheen uneven.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-06-G6

- **Area and section:** Product / Mira Console (source product: Mira Console, now Moor Stool)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Moor Stool, in use, hands, different room.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In a bedroom: the stool at the foot of a bed made with undyed linen sheets, a person's hands pulling on a wool sock, seen from a high three-quarter angle, a plaster wall and a smoked oak floor, low sun across the bed.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

People: Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G1

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, different angle, overhead.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down raking view along the seat: the three 12 mm wide, 6 mm deep round-bottom grooves spaced 8 cm centre to centre, each stopping 8 cm short of the ends with a rounded finish, the middle on the centreline, light skimming into them.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G2

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, joinery detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close view of one end: the end panel 3.5 cm thick with its 18 by 22 cm window with 15 mm rounded corners, the small trapezoid of sliding dovetail end grain 1.2 cm tall on the long edge of the slab, seat edge 4.5 cm thick with the 25 degree underside bevel.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G3

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a pair of waxed leather boots with laces open on the seat, a hand pulling a lace tight, sleeve of a dark waxed jacket, seen from a high three-quarter angle, the grooves running past the boots.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G4

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: a Linnet Rail hung on the plaster wall above the bench with one wool coat on a peg and a linen bag on another, seen straight on from 2 m, low sun from the left window.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G5

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, low angle, foot detail.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Floor-level view of one end panel foot: the 5 mm rounded corners meeting the smoked oak boards, a felt pad edge just visible, the lower edge of the window 6 cm above the floor, a faint scuff and a few grains of grit.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-07-G6

- **Area and section:** Product / Vale Bench (source product: Vale Bench, now Furrow Bench)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Furrow Bench, second teasel piece, wide.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. In the hall at distance: the bench under the window, at the far end of the hall a Verge Console, a rust stoneware jug of dried grasses on the bench seat, seen from the hall entrance at eye level with the camera in the doorway.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G1

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, in-room, front elevation.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Straight-on front elevation, camera at drawer height: the 96 cm wide, 6.5 cm tall drawer front with the 3 mm shadow gap above it, grain continuing from the top, the 1.4 cm tall by 70 cm long finger slot lined with 2 mm patinated bronze along its lower edge, the four legs and aprons.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G2

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: fingertips in the bronze-lined finger slot drawing the drawer open 3 cm, the bronze strip darkened with touch, walnut grain sharp, seen close from slightly below, the lamp base soft behind.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G3

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, joinery detail, open drawer.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Drawer open 20 cm, seen from a high three-quarter angle: the white oak drawer box with visible dovetails, interior 90 by 24 by 5 cm, a set of iron keys and a folded linen cloth inside.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G4

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, different angle, side elevation.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Side elevation, camera at the height of the aprons: the four legs 4.5 cm square at the apron tapering on the two inner faces only to 2.8 cm at the floor so the outer faces stay straight, the 7 cm aprons set 2 cm back, the 3 cm top with its 30 degree underside bevel.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G5

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, second teasel pieces.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With second pieces: a Linnet Rail above the console with a wool coat on one peg, the Furrow Bench visible at one end under the window, seen from the hall entrance at eye level.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-08-G6

- **Area and section:** Product / Soren Dining Table (source product: Soren Dining Table, now Verge Console)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Verge Console, material detail, overhead.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Top-down close on the top surface and one front corner: the book-matched seam between the two edge-glued 3 cm boards, the 3 mm eased arris, a shallow stoneware bowl holding two iron keys, a faint ring from a cup, walnut straight grain.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G1

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, joinery detail, side.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Side-on close view of one peg: the 10 degree upward tilt, the 2.8 cm base tapering to 2.2 cm at the tip, the 11 cm length, the 3 cm patinated bronze cap with its slightly domed face and rounded edge, the ash board face behind.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G2

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, in-room, front elevation.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Straight-on elevation of the empty rail, the whole 100 cm length and 12 cm height, five pegs spaced 20 cm centre to centre with the first 10 cm from each end, all on the centreline, plain plaster wall, no coat or bag.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G3

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, in use, hands.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The piece in use: a hand hanging a folded oatmeal wool scarf over one peg, the other hand holding a flat cap, seen from the side at eye level, the scarf draping over the tilted peg and not sliding.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G4

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, second teasel piece.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. With a second piece: the rail hung above a Furrow Bench with a pair of boots on the floor beneath, a wool coat on a peg, seen from a low angle in the hall.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G5

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, material detail, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Macro of one bronze cap: the patinated disc (#4B3A2B with rubbed highs #9A7B4F) 3 cm across and 6 mm thick on the flat-cut walnut peg tip, walnut end grain visible round it, tiny scratches and a thumb-rubbed bright spot.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### P-09-G6

- **Area and section:** Product / Alder Chair (source product: Alder Chair, now Linnet Rail)
- **Slot ratio:** 373:450, 373x450 (lightbox 626x860)
- **New subject:** Linnet Rail, different angle, from below.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Strip 373:450: keep full width, crop to the central 1236 px of height. Lightbox 626:860: keep full width, crop to 1024x1406 centred. Keep the key subject inside the central 80 percent of the height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Low angle from beneath and to the side: the rail's 2.5 cm thick ash board with the eased long edge and 4 mm rounded end, the concealed cleat leaving a thin shadow gap behind, the pegs tilting upward, a coat sleeve hanging from the end peg.

Use the approved main shot of this piece in this chat as the reference: same timber, same joinery, same proportions.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-01

- **Area and section:** Home / Hero
- **Slot ratio:** 16:9 (cover, 100svh), 1440x900 (2560x1440 export)
- **New subject:** Hero: Fallow Table with two Tansy Chairs in a dark warm room, low sun, shaded left side empty for copy.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 16:9: full width 1536, central 864 px of height. Phone: crop a tall centre-right slice, the table stays inside it. Keep the left 35 percent of the frame as shaded plaster and floor with no objects, because the wordmark and copy sit there.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A dark, warm full-bleed dining room at the end of the day. Camera at 50 mm, 1.2 m high, looking across the room. The Fallow Table runs left to right in the right two thirds of the frame, seen three-quarter from one end, its walnut wedge visible; two Tansy Chairs, one tucked in and one pulled out 30 cm. A tall window out of frame on the right throws low sun across the oak top and a long raking pool of light across the smoked oak floor. The left third is deep warm shade on trowelled oatmeal plaster, the room's darkest area, with true dark shadows and no objects. No pad on the chairs. A rust stoneware jug of dried grasses on the table.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-02

- **Area and section:** Home / Statement
- **Slot ratio:** 3:4, 705x940
- **New subject:** Statement: Moor Stool seen close beside a plaster wall.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Crop to 3:4: full width 1024, central 1365 px of height. Subject centred in the lower two thirds so the scroll-fill copy beside it breathes.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A close, quiet view of the Moor Stool on the smoked oak floor beside an oatmeal plaster wall with trowel marks, camera at 60 cm height, three-quarter from front left, filling about 55 percent of the frame width. A single raking sunbeam crosses the plaster above it. The linen pad's piped edge and the walnut round leg ends are sharp. Nothing else in the frame except the floor scuff and one dry grass stem lying on the boards.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-03

- **Area and section:** Home / Materials
- **Slot ratio:** 453:547, 453x547
- **New subject:** Material card 1: walnut board, end grain and face grain under raking light.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Crop to 453:547: full width 1024, central 1236 px of height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close studio-free still life, camera straight down at 60 degrees: a walnut offcut (#4A3426, deep chocolate brown, straight grain with fine darker streaks, no sapwood) 30 cm long, 8 cm wide, 4 cm thick, showing both its face grain and its sawn end grain with correct concentric growth rings and tiny checks, lying on an undyed oatmeal linen cloth on an oatmeal plaster ledge. Raking low sun from the left, matte hardwax oil about 5 percent sheen, uneven.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-04

- **Area and section:** Home / Materials
- **Slot ratio:** 453:547, 453x547
- **New subject:** Material card 2: ash board with open cathedral grain and darker late-wood lines.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Crop to 453:547: full width 1024, central 1236 px of height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close still life, camera at 60 degrees: an ash board (#E6D8BC, pale straw cream, open cathedral grain with thin darker late-wood lines) 30 cm long, 9 cm wide and 3 cm thick with an eased 2 mm arris, lying on the same oatmeal linen cloth on a plaster ledge, a thin line of pale shaving curled beside it. Raking low sun from the right, matte hardwax oil about 5 percent sheen. Different light angle and framing from the walnut card.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-05

- **Area and section:** Home / Materials
- **Slot ratio:** 453:547, 453x547
- **New subject:** Material card 3: honed Jura limestone slab with fossil flecks beside a white oak edge.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Crop to 453:547: full width 1024, central 1236 px of height.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close still life, camera at 50 degrees: a honed Jura limestone slab (#D2CBBB warm pale grey, fine darker fossil flecks #B9B09E, matte, no polish, small pits and one faint vein) 25 cm square and 3 cm thick, its 2 cm rounded corner and 3 mm eased arris towards camera, resting beside the long edge of a white oak board (#D9C3A0, quarter-sawn, silver ray fleck) with its 35 degree bevel visible, on a plaster ledge. Low sun from the left grazing the stone.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### H-06

- **Area and section:** Home / Styled spaces
- **Slot ratio:** 16:9 (cover, 100svh), 1440x900
- **New subject:** Rooms band: walnut stool and pale ash shelf in a sunlit corner, linen cushion on the floor.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 16:9: full width 1536, central 864 px. Keep the right 40 percent calm for the CTA copy.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A warm, slightly dim living room corner at 50 mm, low late sun through a window to the left. The Hollin Shelf stands against the left plaster wall with a few linen-bound books and a rust stoneware jug of dried grasses, its four wedged tenon stacks visible. In front of it, the Moor Stool. An undyed oatmeal linen floor cushion lies creased on the smoked oak floor. The right 40 percent is plain trowelled plaster in soft shade with a long window shadow, no objects.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-01

- **Area and section:** Lookbook / Dining
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Sunday, set for eight: Fallow Table laid for a long lunch, late sun at the far end.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A long Sunday lunch just laid, no one present yet: the Fallow Table seen three-quarter from one end, set for eight with oatmeal linen napkins, rust stoneware plates and bowls, a loaf on a plain board, a jug of dried grasses, water glasses of clear thin glass. Two Tansy Chairs at the near side pulled slightly out, no pads, others implied. Low sun through a tall window reaches the far end of the table and the plaster wall.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-02

- **Area and section:** Lookbook / Dining
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** The last chair out: four Tansy Chairs pushed back, plates cleared.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. After the meal: four Tansy Chairs pushed back at angles from the Fallow Table, one with a wool cardigan over the rail, the plates cleared, only two stoneware cups, a crumpled linen napkin and one empty bottle-free jug on the top. Seen from a low three-quarter angle along one long side, late sun low across the floor, a quiet and unhurried feel.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-03

- **Area and section:** Lookbook / Dining
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Bread on walnut: the Wren Board in the middle of the table, bread and figs along its grain.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A mid-table still life at the Fallow Table: the Wren Board lying lengthwise along the oak top with half a loaf, five figs and a knife along its grain, a folded linen napkin, one stoneware cup. Camera 45 degrees above, close enough that the board fills the lower half of the frame; one hand from the side takes a fig. Raking sun from the left, oak ray fleck sharp.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Wren Board (serving board), exact form specification, do not change any dimension or joint: A long serving board, 46 cm by 20 cm, 2.2 cm thick, cut from one plank of walnut (`#4A3426`, deep chocolate brown, straight grain with fine darker streaks), grain running along its length. The body is 34 cm long with a square far end and corners rounded at 1.5 cm. At the near end the board tapers over 12 cm into a handle 5 cm wide and 1.4 cm thick. A 1.2 cm round hole sits 2.5 cm from the tip, threaded with a loop of oatmeal linen cord (`#D8CDB6`, 4 mm across, closed with one hand-tied overhand knot, loop about 9 cm long). The top face is flat and planed. The underside has a 3 mm chamfer round the whole edge so the board seems to float, and the top arris is eased 2 mm. Signature detail: the narrowing handle and its linen loop. No metal. Food-safe oil, low satin, about 15 percent sheen.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-04

- **Area and section:** Lookbook / Living
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Shelf by the window: the Hollin Shelf open on every side, light passing through.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The Hollin Shelf standing a short way from a tall window, its back facing the window so low sun passes through the four shelves and casts barred shadows on the floor and plaster. Some linen-bound books in uneven stacks, one stoneware jug of dried grasses on the 110 cm shelf. Camera at 50 mm, three-quarter from the room side.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-05

- **Area and section:** Lookbook / Living
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** A cup, a book, a lamp: the Bramble Table at arm's length from the sofa.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The Bramble Table at the arm of an undyed oatmeal wool sofa, a rust stoneware cup, an open linen-bound book face down and a small lamp with linen shade on the limestone top, the shadow gap under the stone visible. Seen from a low three-quarter angle at sofa height, evening sun low from the left across the wool.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-06

- **Area and section:** Lookbook / Living
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Feet up, finally: the Moor Stool pulled up to an armchair.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** Feet only (fictional)
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A plain armchair in undyed oatmeal wool with square low arms (generic, not a known design) at the left, the Moor Stool pulled up in front with two feet in thick wool socks on its linen pad, a linen-bound book fallen open on the floor, a stoneware cup on the boards. Low three-quarter angle, low sun from the right, plaster wall behind.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

People: Feet only, no face: adult feet in thick undyed wool socks with a darned heel, the hems of dark linen trousers; real creases in the sock.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-07

- **Area and section:** Lookbook / Entryway
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Boots off, bag down: the Furrow Bench beneath the Linnet Rail.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A hallway as the front door closes: the Furrow Bench against a plaster wall with a linen bag on the seat, one pair of leather boots abandoned on the floor beside it with laces trailing, the Linnet Rail above holding a grey wool coat on one peg and a flat cap on another. Seen at eye level from 2.5 m, low sun from a side window along the floor.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-08

- **Area and section:** Lookbook / Entryway
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Keys in the drawer: the Verge Console in a narrow hall, drawer a little open.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The Verge Console in a narrow hall seen from the door end at a three-quarter angle: a small lamp lit warmly (a real lamp, no glow or bloom), a shallow stoneware bowl, the drawer open about 4 cm with a glimpse of the white oak dovetailed box and a key ring. The walnut top carries a faint ring from a cup. Low sun from a window at the far end.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-09

- **Area and section:** Lookbook / Workshop
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Marking the tenon: a pencil line across oak end grain.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close view on a workbench: a hand holding a try square against a white oak board (#D9C3A0, quarter-sawn) while a flat carpenter's pencil draws a thin line across its end grain, shavings and one small chisel beside it, a pale pencil line and a darker scribed line both visible. Raking low sun from a window, sawdust in the light.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### L-10

- **Area and section:** Lookbook / Workshop
- **Slot ratio:** 335:460 tile, 626:860 lightbox, 335x460 / 626x860
- **New subject:** Wedges, ready to drive: walnut wedges laid out on the bench.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Tile 335:460 and lightbox 626:860 are the same ratio: crop full width 1024 to the central 1406 px of height. Keep the subject inside the central 85 percent.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A row of nine tapered walnut wedges (#4A3426, each 3 cm tall and about 7 cm long, one end thin, one end thick, slightly different lengths) laid out left to right on an old pine workbench with saw marks and a pencil, beside a wooden mallet and a pale oak stretcher end showing its rectangular mortise, a few shavings. Seen from 60 degrees above in low sun.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-01-T

- **Area and section:** Journal / on-quiet-forms
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** Walnut wedge driven through a pale oak tenon, close.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Macro top-down view of the end of the oak stretcher passing through a trestle leg of the Fallow Table, standing 1 cm proud, with its dark walnut wedge (3 cm tall, tapered) driven across it, the surrounding oak ray fleck and open pores sharp, a tiny gap shadow, dust in the raking light.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-01-I1

- **Area and section:** Journal / on-quiet-forms
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Oak stretcher end through a trestle leg with a walnut wedge, seen from the side.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Side view at 45 degrees: the end of a pale oak stretcher passing through a rectangular mortise in a trestle leg, a dark walnut wedge driven across it, the 9 cm bearer and the underside of the 4 cm top above, the plaster wall and floor behind in sharp focus, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-01-I2

- **Area and section:** Journal / on-quiet-forms
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** A Hollin Shelf end board laid flat on the bench with its tenon slots, a wedge in hand.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. The ash end board of the Hollin Shelf (3 cm thick, 32 cm deep, 150 cm tall) lying flat on a pine workbench, the four horizontal slots for the tenons visible, a loose shelf with its 2.5 cm by 18 cm tenon beside it, a hand holding up one tapered walnut wedge 1.2 cm thick and 7 cm long, shavings, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-02-T

- **Area and section:** Journal / soft-structure
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** A hand wiping an oak top with a cloth, low light.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A hand in a folded undyed cotton cloth wiping the white oak top of a Fallow Table along the grain, the damp wipe still reflecting a thin strip of low sun, ray fleck and open pores sharp, the 35 degree underside bevel of the edge and a stoneware jug soft at the far end.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-02-I1

- **Area and section:** Journal / soft-structure
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Folded cotton cloth and an open tin of hardwax oil beside an oak table edge.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A folded undyed cotton cloth and a plain unlabelled round metal tin of clear hardwax oil, lid beside it, a thin brush, on the oak top of a Fallow Table close to its edge, 3/4 view with the bevel and the edge visible, low sun. No label, no text on the tin.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-02-I2

- **Area and section:** Journal / soft-structure
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** A light ring mark on oiled oak and a fine sandpaper block beside it.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close raking view of an oiled oak top with one faint pale ring from a cup, a folded piece of fine sandpaper and a small block beside it, a few fine oak dust motes, the matte sheen uneven, the table edge and bevel visible at the frame edge, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-03-T

- **Area and section:** Journal / still-objects
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** Furrow Bench beneath the Linnet Rail, a coat and a linen bag.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A hall wall at eye level: the Furrow Bench with a linen bag on its seat, the Linnet Rail above with a grey wool coat on one peg, window light from the left on plaster.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-03-I1

- **Area and section:** Journal / still-objects
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Low white oak bench under a plaster wall, a wool coat hanging from an ash peg rail above it.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A different framing from the cover: camera low at 60 cm and at the left end of the bench looking along its length, a pair of boots on the floor, the Linnet Rail pegs tilting upward above with the coat sleeve falling. Low sun from a window at the far end.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Linnet Rail (wall peg rail), exact form specification, do not change any dimension or joint: A wall-hung peg rail, 100 cm long and 12 cm tall, an ash board (`#E6D8BC`, 2.5 cm thick, cathedral grain running lengthwise), long edges eased 3 mm, ends square with 4 mm rounded corners. Hung on a concealed cleat, so no fixings show on the face. Five round walnut pegs (`#4A3426`) project from the face, 2.8 cm across at the base tapering to 2.2 cm at the tip, 11 cm long, spaced 20 cm centre to centre with the first 10 cm from each end, all on the board's centreline and each tilted upward by 10 degrees. Each peg tip is cut flat and capped with a patinated bronze disc (`#4B3A2B`, rubbed highs `#9A7B4F`), 3 cm across and 6 mm thick, face very slightly domed, edge rounded. The bronze caps on the walnut are the signature detail. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-03-I2

- **Area and section:** Journal / still-objects
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** Verge Console top: lamp, bowl and keys, close.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close top-down three-quarter on the left end of the Verge Console: a stoneware bowl with keys, a folded letter without readable text, the base of a small lamp, the drawer front below with its bronze-lined slot just visible, walnut grain and ring marks, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Verge Console (console), exact form specification, do not change any dimension or joint: A slim entry console, 150 cm wide, 32 cm deep and 80 cm high, in walnut (`#4A3426`, straight grain, grain running lengthwise). Top: two book-matched boards edge-glued, 3 cm thick, top arris eased 3 mm, underside edge beveled 30 degrees. Four legs, 4.5 cm square at the apron, tapering on their two inner faces only to 2.8 cm at the floor, so the outer faces stay straight and flat. Aprons 7 cm deep and 2.5 cm thick join the legs by mortise and tenon, set 2 cm back from the leg faces. A single drawer sits in the front apron zone, centred, 96 cm wide and 6.5 cm tall, with a 3 mm shadow gap above it, and its front is cut from the same board as the top, so the grain runs on continuously across the gap. The drawer has no knob: a finger slot 1.4 cm tall and 70 cm long is cut along the lower edge of the drawer front, lined with a 2 mm sheet of patinated bronze (`#4B3A2B`, rubbed highs `#9A7B4F`). The drawer box is white oak with visible dovetails when open, interior 90 by 24 by 5 cm. The grain-matched drawer front and bronze-lined slot are the signature detail. Satin hardwax oil, about 8 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-04-T

- **Area and section:** Journal / why-we-make-slowly
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** A corner of the limestone top with the shadow gap and a bronze pin.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Macro of the corner of the Bramble Table: the limestone corner, the thin 4 mm shadow gap, one patinated bronze pin and the ash apron, fossil flecks and honed matte texture sharp, raking sun from the left.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-04-I1

- **Area and section:** Journal / why-we-make-slowly
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Corner of a pale limestone top above an ash frame, shadow gap and bronze pin.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A slightly wider view at 30 degrees above: the whole top corner and two legs of the Bramble Table, the gap shadow running along two sides, plaster wall and floor, one stoneware cup on the stone.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-04-I2

- **Area and section:** Journal / why-we-make-slowly
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** A coaster, a glass of water and a book on honed limestone.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A hand placing a stoneware coaster and a clear thin glass of water on the limestone top of the Bramble Table, a linen-bound book beside it, seen from above at 60 degrees with the gap and ash edge visible, evening sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

People: Hands only, no face: a woman's hands, early thirties, pale freckled skin, short nails, a plain silver band on the left ring finger, the cuff of a grey wool cardigan.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-05-T

- **Area and section:** Journal / caring-for-solid-wood
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** Three oak boards laid side by side before glue-up.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Top-down on a long pine workbench: three quarter-sawn white oak boards (#D9C3A0) each about 20 cm wide and 4 cm thick laid side by side, grain running the full length, pencil cabinet-marks across the joint, a hand plane and a few shavings, low sun raking along the grain.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-05-I1

- **Area and section:** Journal / caring-for-solid-wood
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Quarter-sawn oak boards and clamps seen low along the grain.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Low angle along the length of three white oak boards on a workbench with six bar clamps lying open beside them, ray fleck and plane marks sharp, the workshop's plaster wall and racks beyond, low sun.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-05-I2

- **Area and section:** Journal / caring-for-solid-wood
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** A thumb checking the eased arris of a finished oak top.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A thumb and finger running along the 2 mm eased arris and the 35 degree bevel of the Fallow Table's finished top edge in the workshop, last oil still showing a satin line, low sun, an oil cloth folded beside it.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a man's hands, fifties, weathered tan skin, a pale healed nick on the left forefinger, fine sawdust in the creases, cuffs of a faded indigo canvas work shirt rolled twice.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-06-T

- **Area and section:** Journal / living-with-fewer-things
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** Hollin Shelf, Bramble Table and Moor Stool grouped by a window.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A living room corner by a window: the Hollin Shelf against the wall, the Bramble Table in front of it, the Moor Stool beside it, a wool throw on the floor, sunlit, camera at 50 mm.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-06-I1

- **Area and section:** Journal / living-with-fewer-things
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** An ash shelf, a small stone-topped table and a walnut stool in the corner of a sunlit room.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. The same corner as the cover from the opposite angle and lower: camera at 50 cm, looking up the shelf, the stone table and the stool in the foreground, the window and curtain beyond.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Bramble Table (side table), exact form specification, do not change any dimension or joint: A small square side table, 52 cm high. Top: a honed Jura limestone slab, 40 cm by 40 cm and 3 cm thick, corners rounded at 2 cm, warm pale grey `#D2CBBB` with fine darker fossil flecks `#B9B09E`, matte, top arris eased 3 mm and underside edge chamfered 5 mm. The stone never touches the wood. It rests on four patinated bronze pins (`#4B3A2B` with rubbed highs `#9A7B4F`), each 8 mm across and 4 mm tall, one near each corner of the frame, leaving a 4 mm shadow gap all the way round. That floating gap is the signature detail. Base: ash (`#E6D8BC`). Four legs 3 cm square at the top tapering on all four faces to 2 cm at the floor, joined under the stone by an apron of 3 cm by 3 cm ash rails forming a 32 cm square frame, flush with the leg faces, with the top of the apron at 48.6 cm. Legs are vertical. Mortise and tenon joints, the tenon ends hidden. Grain vertical in the legs, lengthwise in the rails. Matte hardwax oil on the ash, about 5 percent sheen.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-06-I2

- **Area and section:** Journal / living-with-fewer-things
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** The 110 cm shelf of the Hollin Shelf styled with a jug and three books.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. Close on the upper two shelves of the Hollin Shelf: three linen-bound books in an uneven stack, a rust stoneware jug of dried grasses on the top shelf, nothing else, wedges visible on the end board, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Hollin Shelf (open shelf), exact form specification, do not change any dimension or joint: A freestanding open shelf, 150 cm high, 100 cm wide and 32 cm deep, in ash (`#E6D8BC`, cathedral grain). Two end boards, each 3 cm thick, 32 cm deep and 150 cm tall, grain vertical, top corners eased 4 mm. Each end stands on two 5 cm feet made by cutting a 4 cm tall by 22 cm wide notch from its bottom edge. Four shelves, each 28 cm deep and 2.5 cm thick, grain lengthwise, with the top of each at 30, 70, 110 and 150 cm above the floor; the top shelf is flush with the top of the end boards. Width is measured to the outer faces of the end boards. Each shelf ends in one through-tenon, 2.5 cm thick and 18 cm wide, centred front to back, that passes through a matching slot in the end board and stands 1 cm proud on the outside. A single dark walnut wedge (`#4A3426`, 1.2 cm thick, tapered, about 7 cm long) is driven horizontally through a slot in each tenon. Seen from the side, each end board shows four pale tenon ends, each crossed by a dark wedge, stacked up the board. That stack is the signature detail. No back panel, no visible metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-07-T

- **Area and section:** Journal / making-the-alder-chair
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** A soft brush resting on the linen pad of the Moor Stool.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Top-down at 70 degrees: a soft natural-bristle brush lying across the oatmeal linen pad of the Moor Stool, the piped edge, the seam and the walnut frame corner with its round leg end all in frame, linen slub sharp.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-07-I1

- **Area and section:** Journal / making-the-alder-chair
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** A brush on an oatmeal linen stool pad beside a walnut frame, seen wide.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A wider side view: the Moor Stool on the smoked oak floor with the brush lying on the pad, a clean linen cloth folded on the floor beside it, plaster wall behind, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Moor Stool (footstool), exact form specification, do not change any dimension or joint: A low rectangular stool, 40 cm high including the pad, 50 cm wide and 38 cm deep. Walnut (`#4A3426`, straight grain). A frame of four rails, each 4 cm wide and 5 cm tall, forms a rectangle 50 by 38 cm with corners rounded at 1.5 cm, grain running along each rail, its top at 36 cm. Four round legs, 4 cm across at the top tapering to 3 cm at the floor, vertical, pass through the frame corners and finish flush with the top of the frame as round end-grain discs 4 cm across, which is the signature detail. The pad sits inside the frame opening of 42 by 30 cm: oatmeal Irish linen (`#D8CDB6`, loose plain weave, small slubs) over firm natural latex, crowning 4 cm above the frame, edge turned under with a 6 mm piped edge in the same linen, with one hand-stitched seam visible along its lower edge. A thin shadow gap of 3 mm separates the pad from the walnut. No metal visible. Matte hardwax oil on the walnut, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-07-I2

- **Area and section:** Journal / making-the-alder-chair
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** A hand brushing the moss wool pad of a Tansy Chair.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A hand with a soft brush lifting dust from the round moss wool pad (#5F6B4B, 38 cm across, 1 cm thick) lying on the ash seat of the Tansy Chair, wool fibres sharp, the dished seat and rolled front edge visible, low sun.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown here with a round felted moss wool pad on the seat. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

People: Hands only, no face: a woman's hands, late thirties, light olive skin with fine creases at the knuckles, short unpainted nails, a thin faded scar on the right thumb, sleeves of an oatmeal linen shirt pushed to mid forearm.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-08-T

- **Area and section:** Journal / styling-an-entryway
- **Slot ratio:** 510:340 (card 453:450), 510x340
- **New subject:** Three offcuts, oak, ash and walnut, end grain up.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Card 453:450 is a centred square crop of the 3:2 original; row 510:340 is the full width crop of the central 1024 px. Keep the subject inside the central square.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Three short offcuts stood on end on a workbench, left to right a pale honey white oak (#D9C3A0), a straw ash (#E6D8BC) and a deep brown walnut (#4A3426), each about 8 cm square and 12 cm tall, end grain facing the camera at 40 degrees so the growth rings, rays and pores differ clearly, raking sun.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-08-I1

- **Area and section:** Journal / styling-an-entryway
- **Slot ratio:** 16:9 or 4:5 (natural), 800 wide
- **New subject:** Three short boards side by side, face grain.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Inline: use full frame, or crop to 16:9 (full width 1536, central 864 px) or 4:5; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. The same three timbers as three 25 cm boards laid side by side, face up, on a plaster ledge: oak with silver ray fleck, ash with open cathedral grain, walnut with fine straight grain, matte oil, gentle raking light from the right.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### J-08-I2

- **Area and section:** Journal / styling-an-entryway
- **Slot ratio:** 2:3 or 16:9 (natural), 800 wide
- **New subject:** Plane shavings of the three timbers in three small curls.
- **ChatGPT size:** 1024x1536 portrait. **Crop:** Inline: use the full frame as 2:3, or crop to 16:9 (full width 1024, central 576 px) if the layout wants landscape; keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1024x1536 portrait. A close still life: a small hand plane on its side on a workbench with three curls of shaving beside it, one pale oak, one straw ash, one dark walnut, each with its own translucency and curl, low sun from the left.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### T-01

- **Area and section:** Journal / Author
- **Slot ratio:** 1:1, 100x100 (export 400x400)
- **New subject:** Maren Vell, founder and designer, at the drawing table.
- **ChatGPT size:** 1024x1024 square. **Crop:** Square 1:1, export 400x400. Keep the face in the central 70 percent.
- **People:** Fictional woman, early forties, olive skin with fine crow's feet, dark brown hair streaked with grey tied back loosely, no makeup, charcoal linen apron over an oatmeal knit, a flat pencil behind one ear
- **Text or logo:** none.

```text
Generate one image. Size 1024x1024 square. Candid portrait, face sharp at f/8, real skin with visible pores, fine lines and small blemishes, individual hairs and flyaways, no retouching, no beauty smoothing, no studio gloss. Face fills about 60 percent of the frame height, head and shoulders, centred for a circular 100 px crop. The person is fictional and does not resemble any real person. Maren Vell, founder and designer of a small furniture workshop: a woman in her early forties looking down at a tracing-paper sketch of a table elevation on a pale drawing table, a pencil in her right hand, in a plaster-walled workshop corner with a window, soft low side light on one cheek. The sketch is only lines and dimension ticks, no lettering.

No pieces of furniture are the subject.

People: Fictional woman, early forties, olive skin with fine crow's feet, dark brown hair streaked with grey tied back loosely, no makeup, charcoal linen apron over an oatmeal knit, a flat pencil behind one ear.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### T-02

- **Area and section:** Journal / Author
- **Slot ratio:** 1:1, 100x100 (export 400x400)
- **New subject:** Dov Anselm, head of the workshop, at the bench.
- **ChatGPT size:** 1024x1024 square. **Crop:** Square 1:1, export 400x400. Keep the face in the central 70 percent.
- **People:** Fictional man, early fifties, tan weathered skin, short grey beard, deep forehead lines, reading glasses pushed up into thinning grey hair, sawdust on forearms, faded indigo canvas apron over a rolled-sleeve shirt
- **Text or logo:** none.

```text
Generate one image. Size 1024x1024 square. Candid portrait, face sharp at f/8, real skin with visible pores, fine lines and small blemishes, individual hairs and flyaways, no retouching, no beauty smoothing, no studio gloss. Face fills about 60 percent of the frame height, head and shoulders, centred for a circular 100 px crop. The person is fictional and does not resemble any real person. Dov Anselm, head of a small furniture workshop: a man in his early fifties at a pine workbench holding a steel try square against an oak tenon, glancing toward the camera with a half smile, shavings on the bench, plaster wall and a rack of chisels softly in the background but sharp, low sun from a window on his left.

No pieces of furniture are the subject.

People: Fictional man, early fifties, tan weathered skin, short grey beard, deep forehead lines, reading glasses pushed up into thinning grey hair, sawdust on forearms, faded indigo canvas apron over a rolled-sleeve shirt.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### T-03

- **Area and section:** Journal / Author
- **Slot ratio:** 1:1, 100x100 (export 400x400)
- **New subject:** Imogen Rask, studio and care, with an oil cloth.
- **ChatGPT size:** 1024x1024 square. **Crop:** Square 1:1, export 400x400. Keep the face in the central 70 percent.
- **People:** Fictional woman, early thirties, pale freckled skin, red-brown hair in a loose knot with loose strands, grey wool cardigan with a small pill on one elbow, a folded cotton oil cloth in her hand
- **Text or logo:** none.

```text
Generate one image. Size 1024x1024 square. Candid portrait, face sharp at f/8, real skin with visible pores, fine lines and small blemishes, individual hairs and flyaways, no retouching, no beauty smoothing, no studio gloss. Face fills about 60 percent of the frame height, head and shoulders, centred for a circular 100 px crop. The person is fictional and does not resemble any real person. Imogen Rask, studio and client care at a small furniture workshop: a woman in her early thirties standing beside a finished Fallow Table in a plaster-walled showroom corner, a folded undyed cotton oil cloth in one hand, laughing mid-sentence at someone just off camera, a stoneware mug on the oak, evening sun on her hair.

No pieces of furniture are the subject.

People: Fictional woman, early thirties, pale freckled skin, red-brown hair in a loose knot with loose strands, grey wool cardigan with a small pill on one elbow, a folded cotton oil cloth in her hand.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### A-01

- **Area and section:** About / Workshop
- **Slot ratio:** 1400:845 (phone 37:35), 1400x845
- **New subject:** Studio: hands marking a tenon on an oak board at a long workbench, a second maker at the far end.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 1400:845: full width 1536, central 927 px of height. Phone crop 37:35: centre 1082x1024 slice. Keep the marking hands near the centre.
- **People:** Two fictional makers: a man, early fifties (hands marking), and a woman, late twenties, at the far end planing. Real skin, work clothes
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A long working bench in a workshop of oatmeal plaster and old pine, seen from 3 m at 50 mm. In the foreground a man's hands (weathered tan, a healed nick on the left forefinger, sleeves of a faded indigo canvas shirt rolled twice, sawdust in the creases) draw a pencil line across a white oak tenon with a try square, his lowered head and shoulders in frame. At the far end of the bench a woman in her late twenties in a grey linen apron planes a board, her face in three-quarter profile, shavings curling off. Clamps, a chisel roll and boards on racks. Low sun from tall windows along the bench, dust in the light.

People: Two fictional makers: a man, early fifties (hands marking), and a woman, late twenties, at the far end planing. Real skin, work clothes.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### A-02

- **Area and section:** About / Bench
- **Slot ratio:** 1400:724 (phone 37:35), 1400x724
- **New subject:** Boards of oak, ash and walnut stacked on racks above the workbench, hand tools below.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 1400:724: full width 1536, central 794 px of height. Phone crop 37:35: centre 1082x1024 slice of the rack and tools.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A wide view of the workshop wall at 50 mm: timber racks holding stacked boards, the pale honey of white oak, the straw of ash and the dark brown of walnut, end grain showing with real growth rings and stickers between layers, above an old pine workbench with a row of hand planes, chisels in a roll, mallet, try square and a jar of pencils on a plaster wall. Low sun from the left across the end grain, sawdust in the light, a swept floor with a few shavings.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### A-03

- **Area and section:** About / Not fast
- **Slot ratio:** 16:9 (cover, 100svh), 1440x900
- **New subject:** Closing band: Fallow Table in low evening light, one Tansy Chair pulled out.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 16:9: full width 1536, central 864 px of height. The closing line sits over the image, so keep the subject low and the upper 40 percent a calm dark wall.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A dark warm room at dusk, the last low sun striking the oak of the Fallow Table in the lower right two thirds of the frame, seen three-quarter from one end with its wedge visible, one Tansy Chair pulled out 40 cm and angled as if someone just stood up, no pad. The upper half is deep warm shade on trowelled plaster with true dark shadows. One stoneware cup on the table. Quiet and finished.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### C-01

- **Area and section:** Contact / Hero
- **Slot ratio:** 16:9 desktop / tall phone crop, 1440x900
- **New subject:** Contact hero: an open workshop door, low evening light falling across a bench.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 16:9: full width 1536, central 864 px of height. Phone: tall centre crop (central 700 px width), the door and bench stay inside it. Keep the middle calm; copy blocks sit left and right.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. Looking from inside a workshop toward an open wooden door at the far end in late afternoon: low gold-to-neutral sun enters the doorway and lays a long bright rectangle across the old pine bench and the planed floor, the walls oatmeal plaster with trowel marks, shavings, a coat on a peg and a grey cap, tools on the bench, dried grasses seen through the door in the yard. A faint threshold of smoked oak boards. No people.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### E-01

- **Area and section:** 404 / Hero
- **Slot ratio:** 16:9 (cover), 1440x900
- **New subject:** 404: a single Tansy Chair in an open doorway at dusk, a small figure walking away across a field.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 16:9: full width 1536, central 864 px of height. The copy sits over the image, so keep the left third darker and quiet.
- **People:** A tiny fictional figure seen from behind, 40 m away, in a dark wool coat, no face visible
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. A dark plaster room with a wide open door in the right half through which dusk light falls across the smoked oak floor onto a Tansy Chair (no pad) that stands in the doorway. Beyond the door a field of dry grasses and the far small figure of a person in a dark wool coat walking away along a mown path, 40 m off, sharp and tiny. No fog, no haze. Deep warm shade on the left third.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Tansy Chair (dining chair), exact form specification, do not change any dimension or joint: An armless dining chair, 80 cm high, 47 cm wide, 52 cm deep, seat height 45 cm, shown without the seat pad. All ash, pale straw `#E6D8BC`, open cathedral grain with thin darker lines, grain vertical in the legs and lengthwise in the rails. Front legs are round, 3.6 cm across at the seat tapering to 2.4 cm at the floor, vertical. Rear legs are rectangular, 4 cm by 3 cm, raked back 8 degrees below the seat and rising above it to 80 cm, with a slight taper. The seat is a solid ash board 2.2 cm thick, 44 cm wide at the front and 38 cm at the back, front corners 3 cm radius, scooped 8 mm deep into a shallow dish, front edge rolled over a 1 cm radius. Four side rails, 4 cm deep and 2.5 cm thick, are tenoned into the legs under the seat; no stretchers between the legs. Back: a single wide rail, 11 cm tall and 2.2 cm thick, bowed 2 cm convex outward in plan, spanning the rear legs from 66 to 77 cm, leaving a 21 cm open gap above the seat. The rail passes through each rear leg, and the end of each tenon shows as a 12 mm square walnut plug (`#4A3426`) on the outer face of the leg at 71.5 cm. That plug pair is the signature detail. All arrises eased 2 mm, foot bottoms chamfered 1 cm. Matte hardwax oil, about 5 percent sheen.

People: A tiny fictional figure seen from behind, 40 m away, in a dark wool coat, no face visible.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### F-01

- **Area and section:** Global / Footer
- **Slot ratio:** 570:350, 570x350
- **New subject:** Footer: an oak bench and a linen cushion beneath a window in low evening light.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 570:350: full width 1536, central 943 px of height. Keep the subject centred.
- **People:** None.
- **Text or logo:** none.

```text
Generate one image. Size 1536x1024 landscape. The Furrow Bench against an oatmeal plaster wall beneath a tall window in low evening sun, a plump undyed oatmeal linen cushion with a visible crease and slubs on the seat, a rust stoneware jug of dried grasses on the sill above, the grooves in the seat catching the light. Camera at 50 mm, a three-quarter view. No people.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Furrow Bench (bench), exact form specification, do not change any dimension or joint: A low entry bench in white oak (`#D9C3A0`), 130 cm long, 38 cm deep and 46 cm high. Seat slab: 130 by 38 cm, 4.5 cm thick, grain lengthwise, corners rounded at 8 mm, top arris eased 3 mm, underside long edges relieved with a 25 degree bevel. Three shallow grooves run along the top, each 12 mm wide and 6 mm deep with a round bottom, spaced 8 cm centre to centre, the middle one on the centreline, each stopping 8 cm short of the ends with a rounded finish. These grooves, like rows in a ploughed field, are the signature detail. Two end panels, each 3.5 cm thick, 34 cm deep and 41.5 cm tall, stand 15 cm in from each end. They are joined by a sliding dovetail housed in the underside of the seat, so a small trapezoid of end grain shows on both long edges of the slab, 1.2 cm tall. Each panel has a rectangular window, 18 cm wide and 22 cm tall, corners rounded at 15 mm, the bottom of the window 6 cm above the floor. Panel feet have 5 mm rounded corners. No metal. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, text, logos, brands, recognisable designer furniture.
```

### S-01

- **Area and section:** Global / Social
- **Slot ratio:** 1200:630, 1200x630
- **New subject:** Open Graph card: a white oak table in low evening light, the wordmark beneath.
- **ChatGPT size:** 1536x1024 landscape. **Crop:** Crop to 1200:630: full width 1536, central 806 px of height. Keep all objects inside the central 80 percent width and the table in the upper 60 percent of the crop.
- **People:** None.
- **Needs final logo PNG upload:** yes. Attach the final teasel wordmark PNG to the chat before pasting. Place it centred in the bottom third, about 18 percent of the image width, exactly as supplied. If ChatGPT redraws or alters the letters, discard that image and set the wordmark over the clean photograph in design instead.

```text
Generate one image. Size 1536x1024 landscape. A white oak Fallow Table seen straight on from one end in low evening light, in an oatmeal plaster room, the trestle wedge visible, the top bare apart from one stoneware jug of dried grasses. The bottom third of the frame is clean smoked oak floor in soft shade, left empty for the wordmark. Place the attached wordmark image exactly as supplied, not redrawn or retyped, centred horizontally in the bottom third of the frame, about 18 percent of the image width, in its own walnut black, on the floor shade. No other text, no tagline.

If the approved main shot of a piece is attached or earlier in this chat, match it exactly.

TEASEL PIECE, Fallow Table (dining table), exact form specification, do not change any dimension or joint: A long rectangular dining table, 220 cm long, 95 cm wide and 75 cm high, read as a thin slab on two trestle ends. Top: three quarter-sawn white oak boards edge-glued, 4 cm thick, grain running the full length, pale honey `#D9C3A0` with fine silver ray fleck. The underside edge is relieved with a 35 degree bevel 2.5 cm wide, so the visible edge is only 1.5 cm and the top looks thin. Corners rounded at 6 mm radius, top arris eased 2 mm. Base: two identical trestle ends set 30 cm in from each short end. Each end is two rectangular legs, 7 cm wide along the table's length and 5 cm thick, set 12 cm in from the long edges and leaning outward 4 degrees across the width, so the feet land about 5 cm wider than the tops. A 9 cm deep bearer joins each pair at the top, housed into the underside of the top. One stretcher, 6 cm deep and 4 cm thick, runs the full length between the ends at 22 cm above the floor. It passes through a rectangular mortise in each trestle and stands 1 cm proud on the outside, where a single dark walnut wedge (`#4A3426`, 3 cm tall, tapered) is driven across the tenon. Signature detail: the two dark wedges against pale oak. No metal, no textile. Matte hardwax oil, about 5 percent sheen.

No people.

STYLE: medium-format digital back, 80 mm lens (50 mm for wide rooms), f/8 to f/11, tripod, everything sharp. Light: low late-afternoon sun through tall windows, one motivated key, soft floor bounce, highlights clipping only where real sun would, dust in the light. Rooms: oatmeal clay plaster with trowel marks, smoked oak floorboards with wear, gaps and a faint scuff. Props only: rust stoneware, linen-bound books, dried grasses, undyed wool, slightly uneven stacks. Grade: neutral true colour, true dark shadows, never an orange filter, slight film grain. Real material truth: visible grain and pores, linen slub, creases. Banned: plastic or waxy surfaces, mushy grain, warped lines, extra or melted legs, impossible joints, bloom, glow, haze, fake bokeh, painterly texture, any text or logo other than the attached wordmark, brands, recognisable designer furniture.
```
