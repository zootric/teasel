"""Generate docs/revamp/PARITY.md from the inventories below and docs/revamp/slots.json.

Edit the lists here (or the Markdown directly once Stage B starts updating statuses).
Run: python3 scripts/revamp/parity.py
"""
import json, os

ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
slots = json.load(open(os.path.join(ROOT, "docs/revamp/slots.json")))
P = "pending (Stage B)"

sections = [
 ("Header (desktop)", "Logo centred between Shop/About and Contact/Blog, rule below, transparent over dark heroes", "New header composition and lockup per breakpoint"),
 ("Header (phone)", "Logo left, Cart + burger right, dark drop-down panel", "New phone header, menu and cart treatments"),
 ("Home / hero", "Full-bleed dark photo, two copy blocks, giant blur-in wordmark bottom-left", "New hero composition, new image, new wordmark reveal"),
 ("Home / collection", "Rule, section title, copy + taupe button, 3 portrait product cards", "New collection module and card system"),
 ("Home / statement", "Scroll-filled uppercase manifesto left, 3:4 object image right", "New statement composition with scroll fill"),
 ("Home / materials", "Rule, title, copy, 3 material cards with white caption boxes", "New materials module"),
 ("Home / styled spaces", "Full-bleed dark photo, title, three lines, lookbook link", "New lifestyle band"),
 ("Shop / heading", "Blur-in H1, intro, rule", "New page heading pattern"),
 ("Shop / grid", "Auto-fill 300px min columns, 460px tall cards", "New grid arrangement, densities and rhythm"),
 ("Product / hero", "570x600 image left, 2-column spec grid right, title block + CTA", "New product detail layout"),
 ("Product / gallery strip", "Infinite marquee of 6 frames, lightbox", "New gallery treatment keeping loop + lightbox"),
 ("Product / related", "Rule, title, 3 cards (same 3 everywhere)", "New related module, relevant products"),
 ("About / heading + images", "H1, intro, darker rule, wide image, centred lead text, second wide image", "New about story layout"),
 ("About / closing band", "Full-bleed dark photo with two-line heading", "New closing band + CTA (source has none)"),
 ("Lookbook / filters + grid", "Chip filters, 4-col tile grid, lightbox", "New filter control and gallery composition"),
 ("Journal / index", "3-column rows: title, image, excerpt + category; 2-up on tablet", "New index layout"),
 ("Journal / article", "Category, H1, excerpt, rule, author block, 800px body, related", "New article layout"),
 ("Contact", "Full-bleed portrait hero, two copy blocks, giant title", "New contact layout"),
 ("404", "Full-bleed atmospheric photo, copy, two links, giant 404", "New 404 design"),
 ("Footer", "Newsletter left, nav + image right, giant outlined wordmark", "New footer composition"),
]
components = [
 ("SiteHeader", "Desktop bar, phone bar, theme switch, menu/cart panels", "Rebuilt on new tokens"),
 ("RollLink", "Nav hover roll", "Kept, re-timed"),
 ("BrandLogo", "Live Bebas Neue text", "New SVG wordmark lockups"),
 ("CartPanel", "Phone-only empty-cart explainer", "Kept or replaced by real enquiry list (decision in Stage B)"),
 ("SiteFooter", "3 layouts", "Rebuilt"),
 ("NewsletterForm", "Idle/sending/error/done", "Rebuilt with new states and copy"),
 ("MediaCard", "Hover veil + rising label, static-label variant", "Replaced by new card system (see card rows)"),
 ("BlurText", "Per-letter blur-in", "Kept as a language, re-timed to new type"),
 ("Reveal", "30px fade-up", "Kept, re-tuned"),
 ("ScrollRevealText", "Scroll word fill", "Kept, re-targeted"),
 ("SplitHero", "Home and contact hero", "Rebuilt"),
 ("PageHeading", "Title, intro, rule", "Rebuilt"),
 ("ArrowLink", "Text and filled button variants", "Rebuilt (no arrow glyphs after links per brief)"),
 ("Lightbox", "Keyboard, focus restore", "Kept, restyled"),
 ("ProductGallery", "Marquee + lightbox", "Rebuilt"),
 ("ProductDetails / ProductTitle", "Spec grid, price, collection", "Rebuilt with tabular figures"),
 ("ProductGrid / RelatedProducts", "Grids", "Rebuilt"),
 ("LookbookGallery", "Filters + grid + lightbox", "Rebuilt"),
 ("ArticleRow / ArticleBody / RelatedArticles", "Journal", "Rebuilt"),
 ("not-found", "404", "Rebuilt"),
 ("API /api/newsletter", "Webhook forwarder", "Kept, copy updated"),
]
cards = [
 ("Product card (grid)", "335x460, radius 8, hover veil + white label with name + View", "New product card"),
 ("Product card (collection, home)", "453:547 portrait, same hover", "New collection card"),
 ("Material card", "453:547, static white caption with name + 2 lines", "New material/feature card"),
 ("Gallery strip frame", "373x450, hover label, click to lightbox", "New gallery frame"),
 ("Lookbook tile", "335x460, hover label, click to lightbox", "New lookbook tile"),
 ("Related article card", "453x450, static label with title + excerpt", "New article card"),
 ("Journal row", "3-column row with rules", "New journal entry"),
 ("Author block", "100px portrait + name + role", "New author card"),
 ("Filter chip", "Inactive / active / hover", "New filter control"),
 ("Buttons", "Taupe filled 8px radius; uppercase text link + arrow", "New button system (primary, secondary, text)"),
 ("Form field", "Underline input + full-width button", "New field + states"),
]
effects = [
 ("Letter blur-in", "0.7s per glyph, 28ms stagger, blur 10px, y10, once in view"),
 ("Fade-up reveal", "0.6s, 30/15/5px rise, IO threshold 0.5"),
 ("Scroll word fill", "10% to 100% ink across viewport travel"),
 ("Card hover veil + label", "0.5s, ink 20% + 4px blur, label rises from below"),
 ("Nav roll", "0.5s label swap upward"),
 ("Header theme switch", "Transparent/light to paper/ink past hero"),
 ("Gallery strip loop", "60s linear, pause on hover, reduced-motion static scroller"),
 ("Lightbox", "0.3s fade, arrows, Escape, scroll lock, focus restore"),
 ("Filter re-reveal", "Chip colour 0.3s, new tiles fade up"),
 ("Journal hover scale", "Image 1.02 over 0.7s"),
 ("Arrow nudge", "2px up-right on hover"),
 ("Footer link hover", "Opacity 60%"),
 ("Phone menu / cart panels", "Header turns dark, panel expands"),
 ("Reduced motion variants", "All of the above disabled or static, content fully visible"),
]
brand = [
 ("Name", "ARLOW", "New name (Phase 2 pick)"),
 ("Logo structure", "Wordmark only", "Wordmark only (new)"),
 ("Header wordmark", "Bebas Neue live text 24px", "SVG wordmark lockup"),
 ("Hero wordmark", "\"ARLOW®\" display text with blur-in", "New hero brand moment"),
 ("Footer wordmark", "brand/wordmark.svg (ARLOW®)", "New outlined wordmark"),
 ("Favicon", "app/icon.svg letter A in rounded square", "favicon.svg/.ico/16/32/180/192/512 maskable from new wordmark letter"),
 ("Manifest", "None", "site.webmanifest"),
 ("OG / Twitter image", "brand/og.png (source carry-over)", "New OG cards per page type"),
 ("Page titles", "\"<Page> | Arlow\"", "New title template"),
 ("Meta description", "Source copy", "New copy"),
 ("Copyright line", "@2026 ARLOW", "New"),
 ("Collection names", "Quiet Forms, Soft Structure, Still Objects", "New collection names"),
 ("Product names (9)", "Oren, Brant, Noma, Lune, Hald, Mira, Vale, Soren, Alder", "New names"),
 ("Author names (3)", "Elin Marsh, Tomas Reyes, Ada Okafor", "New fictional people"),
 ("Contact email", "hello@arlowstudio.com", "New demo address on the new domain"),
 ("Tagline", "Quiet, Handmade Solid Wood Furniture", "New tagline (2-6 words)"),
]
assets = [
 ("Fonts", "Inter, Inter Tight, Bebas Neue via next/font/google", "New OFL faces, self-hosted, subset, preloaded"),
 ("Image files", "114 files in public/images", "New files, new names, WebP/AVIF, srcset"),
 ("data/products.ts", "9 products with source copy", "Rewritten"),
 ("data/articles.ts", "8 articles with source copy", "Rewritten"),
 ("data/lookbook.ts", "10 entries", "Rewritten"),
 ("data/site.ts", "Nav, materials, email", "Rewritten"),
 ("app/globals.css", "Source tokens and comments", "New token system"),
 ("README.md", "Describes source fidelity work", "Rewritten for the Original"),
 ("Comments naming the source", "globals.css, SiteHeader, data headers", "Removed"),
 ("/materials redirect", "Redirect to home section", "Keep only if the new IA has a materials anchor"),
 ("docs/revamp/* (internal)", "Names the source on purpose", "Excluded from the sold repository (D-004)"),
 ("scripts/revamp/*", "Capture, inventory, slot tools", "Keep internally; exclude from sold repo unless useful"),
 ("public/images/brand/og.png", "Source share card", "Deleted and replaced"),
 ("sitemap.xml / robots.txt", "Missing", "Add"),
 ("Structured data", "Missing", "Add Organization, Product, Article, BreadcrumbList"),
]
trace_terms = ["Arlow", "ARLOW", "arlow", "arlowstudio", "framer", "Framer", "Quiet Forms", "Soft Structure", "Still Objects",
               "Oren", "Brant", "Noma", "Lune", "Hald", "Mira", "Vale", "Soren", "Alder", "Elin Marsh", "Tomas Reyes", "Ada Okafor",
               "framerusercontent", "We sketch. We prototype. We reduce.", "Nothing weekly. Nothing automated.", "Bebas", "wordmark.svg", "og.png"]

L = []
w = L.append
w("# Parity matrix\n")
w("One row per section, component, card type, effect, image slot, brand element and asset. **Now** describes the source (tag `source-baseline`); **Becomes** is the Stage B target; **Status** is updated by Stage B. A row is done only when its new version is built, captured side by side in `docs/revamp/compare/`, and at least as rich as the source.\n")
w("Generated by `scripts/revamp/parity.py` from `docs/revamp/slots.json`. Once Stage B begins, edit statuses here directly.\n")
def table(title, rows, cols=("Item", "Now", "Becomes", "Status")):
    w(f"\n## {title}\n")
    w("| " + " | ".join(cols) + " |"); w("|" + "---|" * len(cols))
    for r in rows: w("| " + " | ".join(r) + " |")
table("Sections", [(a, b, c, P) for a, b, c in sections])
table("Components", [(a, b, c, P) for a, b, c in components])
table("Card types and controls", [(a, b, c, P) for a, b, c in cards])
table("Effects", [(a, b, "Kept, re-timed and re-targeted to the new layout, same or better feel", P) for a, b in effects])
table("Brand elements", [(a, b, c, P) for a, b, c in brand])
table("Assets and code", [(a, b, c, P) for a, b, c in assets])
table("Image slots (113)", [(s["id"], f'{s["area"]} / {s["section"]}: {s["subject"]} ({s["source"]})', f'New realistic image, {s["aspect"]}, people: {s["people"]}, text/logo: {s["text_logo"]}', P) for s in slots],
      cols=("Slot", "Now", "Becomes", "Status"))
w("\n## Source trace search (Phase 6 cleanup)\n")
w("Search the whole repository, `public/`, metadata and built output for each term (case-insensitive) and record the result count. Every count must be zero, excluding `docs/revamp/` and `scripts/revamp/`, which never ship.\n")
w("| Term | Result count | Status |"); w("|---|---|---|")
for t in trace_terms: w(f"| `{t}` | not yet run | {P} |")
w("\nAlso check: image file names, alt text, code comments, `package.json` name, domain names, analytics IDs, and EXIF metadata in new images.\n")
open(os.path.join(ROOT, "docs/revamp/PARITY.md"), "w").write("\n".join(L) + "\n")
print("rows:", len(sections) + len(components) + len(cards) + len(effects) + len(brand) + len(assets) + len(slots) + len(trace_terms))
