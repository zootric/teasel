"""Image slot list for the revamp. Every realistic image placement on the source site.

Run: python3 scripts/revamp/slots.py  -> writes docs/revamp/slots.json and prints Markdown tables.
Fields: id, area, section, purpose, aspect, size (rendered px at 1440), subject (source content),
people (y/n + note), text_logo (does the new image need copy/logo/design inside it), source file.
"""
import json, os

S = []
def add(id, area, section, purpose, aspect, size, subject, people="no", text="no", src=""):
    S.append(dict(id=id, area=area, section=section, purpose=purpose, aspect=aspect, size=size,
                  subject=subject, people=people, text_logo=text, source=src))

# Home
add("H-01", "Home", "Hero", "Full-bleed brand hero behind wordmark", "16:9 (cover, 100svh)", "1440x900 (2560x1440 export)", "Dark concrete room, slatted teak armchair on black steel frame, low raking light", src="home/hero.jpg")
add("H-02", "Home", "Statement", "Sculptural object beside scroll-fill manifesto", "3:4", "705x940", "Studio render: black sculpted stool with organic branching legs on pale grey", src="home/statement.png")
add("H-03", "Home", "Materials", "Material card 1 (wood)", "453:547", "453x547", "Raw live-edge oak chair, studio white", src="materials/oak.png")
add("H-04", "Home", "Materials", "Material card 2 (metal)", "453:547", "453x547", "Abstract chrome/steel macro streak on black", src="materials/steel.png")
add("H-05", "Home", "Materials", "Material card 3 (textile)", "453:547", "453x547", "Folded undyed linen with turned wood rack, warm shadow", src="materials/linen.png")
add("H-06", "Home", "Styled spaces", "Full-bleed lifestyle band behind CTA copy", "16:9 (cover, 100svh)", "1440x900", "Dim living room, rust velvet armchair and ottoman, glowing cube lamp", src="home/styled-spaces.jpg")

products = [
 ("oren-mirror", "Oren Mirror (round mirror, hand-turned oak frame)", [
   "Round mirror on leather strap above black console, white wall", "Round mirror above fireplace in cream living room", "Leather-strap mirror in dark room with spot lights",
   "Small round table mirror on stone base, dark shelf", "Round brass-framed mirror reflecting pendant lights (watermarked)", "Back-lit round mirror beside olive tree and art"]),
 ("brant-pedestal", "Brant Pedestal (solid ash plinth)", [
   "Marble coffee table in high-rise living room (does not show product)", "Dark minimalist living room with shelving", "Armchair by window in bright room",
   "Grey armchair with floor lamp", "Beige sofa room with long art", "Living room with timber screen shelving"]),
 ("noma-tray", "Noma Tray (carved walnut tray)", [
   "Walnut table with black chair and mug (does not show tray)", "Dining room with tall windows", "Hands carving wood with chisel",
   "Chisels on pale timber", "Maker shaping wood at bench", "Mirror reflecting orange dining room"]),
 ("lune-side-table", "Lune Side Table (round oak side table)", [
   "Bright living room with round coffee table (does not show product)", "Grey armchair with floor lamp", "White sofa and leather chair, black pendant lamp",
   "Concrete loft living room", "Leather lounge chairs living room", "Cream sofa with sculptural chair"]),
 ("hald-open-shelf", "Hald Open Shelf (oak open shelving)", [
   "Living room with timber screen shelving", "Open-plan dining and living", "Sunlit living room, wood sideboard",
   "Beige living room with art", "Maker planing wood (person)", "Workshop interior with benches"]),
 ("mira-console", "Mira Console (oak console, optional travertine)", [
   "Hallway with leather-strap mirror, cabinet and rattan pendant", "Brass round mirror reflecting pendants (watermarked)", "Beige sofa room with long art",
   "Back-lit oval mirror with olive branch", "Round mirror on grey wall reflecting room", "Oval mirror on blush wall"]),
 ("vale-bench", "Vale Bench (white oak bench)", [
   "Studio render: curved bentwood lounge chair in arched niche", "Dining room with white chairs and rug", "Yellow spindle chair in green room",
   "Wall shelf and desk with oak chair", "Dining room with chandelier", "Dark dining room with globe chandelier"]),
 ("soren-dining-table", "Soren Dining Table (white oak table)", [
   "Rustic table and oak chair in sunlit white room, sea view", "Oak table with black chairs and rug", "Dining room with pendants and patterned rug",
   "Black dining table by large windows", "Dining table by panoramic window", "Long dining room with sideboard"]),
 ("alder-chair", "Alder Chair (white oak dining chair)", [
   "Close-up of oak chair seat and rough table leg in raking light", "Spindle-back vintage chair", "Bentwood chair below blinds",
   "Plywood chair on lilac studio", "Cane armchair in sunlit dark room", "Plywood chair on yellow studio"]),
]
for i, (slug, name, gal) in enumerate(products, 1):
    add(f"P-{i:02d}-M", "Product", name.split(" (")[0], "Main shot: shop card, product hero, home/related cards", "570:600 (hero), 335:460 (card)", "570x600 / 335x460", gal[0] if i in (2,3,4) else f"Primary shot of {name}", src=f"products/{slug}/main.*")
    for g in range(1, 7):
        subj = gal[g-1] if i not in (2,3,4) else gal[g-1]
        add(f"P-{i:02d}-G{g}", "Product", name.split(" (")[0], f"Gallery strip frame {g} (lightbox on click)", "373:450", "373x450 (lightbox 626x860)", subj,
            people="yes (hands/maker)" if (slug, g) in {("noma-tray",3),("noma-tray",5),("hald-open-shelf",5),("hald-open-shelf",6)} else "no", src=f"products/{slug}/gallery-{g}.*")
# fix main subjects
for s in S:
    if s["id"] == "P-01-M": s["subject"] = "Leather-strap round mirror above black console, lamp, cactus"
    if s["id"] == "P-02-M": s["subject"] = "High-rise living room with marble block table (product not shown)"
    if s["id"] == "P-03-M": s["subject"] = "Walnut round table, black spindle chair, mug (product not shown)"
    if s["id"] == "P-04-M": s["subject"] = "Living room with round coffee tables and globe pendants (product not shown)"
    if s["id"] == "P-05-M": s["subject"] = "Living room with timber screen shelving"
    if s["id"] == "P-06-M": s["subject"] = "Hallway: leather-strap mirror, blue cabinet, rattan pendant"
    if s["id"] == "P-07-M": s["subject"] = "Studio render: bentwood lounge chair in warm arched niche"
    if s["id"] == "P-08-M": s["subject"] = "Rustic table edge and oak chair, hard sunlight, sea glimpse"
    if s["id"] == "P-09-M": s["subject"] = "Oak chair seat and dark table leg in raking light"
# product gallery real subjects (fix by source file contents)
gal_fix = {
 "P-01-G1": "Round mirror above fireplace, cream living room", "P-01-G2": "Leather-strap mirror in dark room with spot lights", "P-01-G3": "Small round table mirror on stone base",
 "P-01-G4": "Brass round mirror reflecting pendant lights (watermarked)", "P-01-G5": "Back-lit round mirror, olive tree, art", "P-01-G6": "Back-lit mirror over blush vanity",
 "P-02-G1": "Dark minimalist living room, curved armchair", "P-02-G2": "Mid-century armchair by window", "P-02-G3": "Grey armchair, tripod floor lamp",
 "P-02-G4": "Beige sofa room with long abstract art", "P-02-G5": "Living room with timber screen shelving", "P-02-G6": "Bright living room with round tables",
 "P-03-G1": "Dining room with tall windows, bentwood chairs", "P-03-G2": "Hands carving wood with chisel", "P-03-G3": "Chisels on pale timber",
 "P-03-G4": "Maker shaping wood at bench", "P-03-G5": "Mirror reflecting orange dining room", "P-03-G6": "Glass dining table, stone wall",
 "P-04-G1": "Grey armchair, tripod floor lamp", "P-04-G2": "White sofa, leather sling chair, black pendant", "P-04-G3": "Concrete loft living room",
 "P-04-G4": "Cognac lounge chairs living room", "P-04-G5": "Sculptural lounge chair, cream sofa", "P-04-G6": "Cream modular sofa, white cabinetry",
 "P-05-G1": "Open-plan dining and living, grey sofa", "P-05-G2": "Sunlit living room, oak sideboard", "P-05-G3": "Beige living room with botanical art",
 "P-05-G4": "Maker planing wood (man, watch)", "P-05-G5": "Workshop interior with benches", "P-05-G6": "Smiling maker at workshop bench",
 "P-06-G1": "Brass round mirror reflecting pendants (watermarked)", "P-06-G2": "Beige sofa room with long art", "P-06-G3": "Back-lit oval mirror with olive branch",
 "P-06-G4": "Round mirror on grey wall reflecting room", "P-06-G5": "Oval mirror on blush wall", "P-06-G6": "Dining table with grey chairs, window",
 "P-07-G1": "Dining room, white chairs, striped rug", "P-07-G2": "Yellow spindle chair in green room", "P-07-G3": "Floating shelf and oak desk with chair",
 "P-07-G4": "Dining room with linear chandelier", "P-07-G5": "Dark-panelled dining room, globe chandelier", "P-07-G6": "Sunlit workshop interior",
 "P-08-G1": "Oak table, black chairs, rug", "P-08-G2": "Dining room with pendants, patterned rug", "P-08-G3": "Black dining table by large windows",
 "P-08-G4": "Dining table by panoramic window", "P-08-G5": "Long dining room with sideboard", "P-08-G6": "Live-edge table, green chairs, prints",
 "P-09-G1": "Spindle-back vintage chair", "P-09-G2": "Bentwood chair below blinds", "P-09-G3": "Plywood chair on lilac studio",
 "P-09-G4": "Cane armchair, hard sunlight", "P-09-G5": "Plywood chair on yellow studio", "P-09-G6": "Plywood chair on concrete, long shadow",
}
for s in S:
    if s["id"] in gal_fix: s["subject"] = gal_fix[s["id"]]
for s in S:
    if s["id"] in ("P-03-G2","P-03-G4","P-05-G4","P-05-G6"): s["people"] = "yes (hands/maker)"
    elif s["id"].startswith("P-") : s["people"] = "no"

add("A-01", "About", "Workshop", "Wide studio-story image under H1", "1400:845 (phone 37:35)", "1400x845", "Two makers in masks sanding at trestle bench, cluttered workshop", people="yes (2 makers)", src="about/workshop.webp")
add("A-02", "About", "Bench", "Second wide image under manifesto", "1400:724 (phone 37:35)", "1400x724", "Workbench, shelves of timber logs, hand tools", src="about/bench.webp")
add("A-03", "About", "Not fast", "Full-bleed dark band behind closing line", "16:9 (cover, 100svh)", "1440x900", "Slatted wooden lounge chair on black base, dark room", src="about/not-fast.webp")
add("C-01", "Contact", "Hero", "Full-bleed hero behind contact copy", "16:9 desktop / tall phone crop", "1440x900", "Man in dark suit and striped tie holding corded phone, warm wall", people="yes (1 man)", src="contact/hero.png")
add("E-01", "404", "Hero", "Full-bleed atmospheric background", "16:9 (cover)", "1440x900", "Silhouette of a woman in teal fog", people="yes (silhouette)", src="not-found/hero.png")
look = [("Dining","The Sunday Table","Black table, wishbone chairs, forest window"),("Dining","Long Table, Low Light","Glass table with timber X base, white room"),("Dining","Morning in the Dining Room","Grey chairs, live-edge table, window"),
        ("Living","Wood and Afternoon Light","Timber screen shelving, sunlit living room"),("Living","The Reading Corner","Grey armchair, tripod lamp, plant"),("Living","A Quiet Living Room","Beige sofa, botanical art"),
        ("Entryway","Hallway, Mirror and Console","Leather-strap mirror, blue cabinet, rattan pendant"),("Entryway","Reflected Light","Round mirror on dark wall reflecting room"),
        ("Workshop","Marking Out","Hands marking timber with pencil, shavings"),("Workshop","By Hand","Man shaping wood at bench")]
for i,(cat,title,subj) in enumerate(look,1):
    add(f"L-{i:02d}", "Lookbook", cat, f"Gallery tile \"{title}\" (lightbox on click)", "335:460 tile, 626:860 lightbox", "335x460 / 626x860", subj,
        people="yes (hands/maker)" if cat=="Workshop" else "no", src=f"lookbook/*")
arts = [("on-quiet-forms","Dining room with orange pendants opening to garden","Oak chair on concrete, long shadow","Round mirror reflecting orange dining room"),
        ("soft-structure","Taupe living room with long abstract art","Living room with globe pendants","White sofa, leather chair, black pendant"),
        ("still-objects","Round mirror above fireplace","Leather-strap mirror in dark room","High-rise living room, marble block table"),
        ("why-we-make-slowly","Hands and band saw, black and white","Hands marking timber, shavings","Hands carving with chisel"),
        ("caring-for-solid-wood","Dining room, tall windows, bentwood chairs","Oak table, black chairs","Chisels on timber"),
        ("living-with-fewer-things","Dark minimalist living room, curved armchair","Open-plan dining and living","Mid-century armchair by window"),
        ("making-the-alder-chair","Maker planing wood (man, watch)","Wall of hand tools","Hands and band saw, black and white"),
        ("styling-an-entryway","Back-lit oval mirror with olive branch","Hallway, strap mirror, rattan pendant","Brass mirror reflecting pendants (watermarked)")]
for i,(slug,t,i1,i2) in enumerate(arts,1):
    ppl = "yes (hands)" if slug in ("why-we-make-slowly","making-the-alder-chair") else "no"
    add(f"J-{i:02d}-T", "Journal", slug, "Index row image and related-article card", "510:340 (card 453:450)", "510x340", t, people=ppl, src=f"blog/{slug}.jpg")
    add(f"J-{i:02d}-I1", "Journal", slug, "Inline article image 1", "16:9 or 4:5 (natural)", "800 wide", i1, people="yes (hands)" if slug=="why-we-make-slowly" else "no", src=f"blog/{slug}/inline-1.jpg")
    add(f"J-{i:02d}-I2", "Journal", slug, "Inline article image 2", "2:3 or 16:9 (natural)", "800 wide", i2, people="yes (hands)" if slug=="making-the-alder-chair" else "no", src=f"blog/{slug}/inline-2.jpg")
for i,(n,role) in enumerate([("elin-marsh","Founder & lead designer"),("tomas-reyes","Head of workshop"),("ada-okafor","Studio & client care")],1):
    add(f"T-{i:02d}", "Journal", "Author", f"Author portrait ({role})", "1:1", "100x100 (export 400x400)", "Studio portrait, moody low-key light", people="yes (portrait, fictional)", src=f"authors/{n}.jpg")
add("F-01", "Global", "Footer", "Newsletter image beside footer nav", "570:350", "570x350", "Man seated on tan leather sofa, single pendant, white room (watermarked)", people="yes (1 man)", src="footer/newsletter.jpg")
add("S-01", "Global", "Social", "Open Graph / Twitter card", "1200:630", "1200x630", "Brand social card (source file is a carry-over)", text="yes (logo + tagline)", src="brand/og.png")

out = os.path.join(os.path.dirname(__file__), "..", "..", "docs", "revamp", "slots.json")
json.dump(S, open(out, "w"), indent=1)
print(len(S), "slots;", sum(1 for s in S if s["people"].startswith("yes")), "with people")
