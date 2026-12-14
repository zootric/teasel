import type { Product } from "./types";

const pieceImages = (slug: string) => ({
  image: `/images/pieces/${slug}/main.webp`,
  gallery: [1, 2, 3, 4, 5, 6].map(
    (n) => `/images/pieces/${slug}/gallery-${n}.webp`,
  ),
});

// The Common Ground collection, in shop order.
export const products: Product[] = [
  {
    slug: "fallow-table",
    name: "Fallow Table",
    type: "Dining table",
    cardLabel: "Fallow Table",
    price: "$3,400",
    collection: "No. 1 · Gathering",
    description: [
      "A table for the long Sunday meal and the empty Tuesday alike. The Fallow Table seats eight without crowding anyone, and its top looks thin from across the room, so it never takes over the space around it.",
      "One stretcher runs straight through both trestle ends and is locked with a dark walnut wedge: a joint you can see and a joint that holds. Nothing sits under the top to catch a knee, so there is always room for one more chair.",
    ],
    dimensions: [
      { label: "Length", value: "220 cm (also 180 cm)" },
      { label: "Width", value: "95 cm" },
      { label: "Height", value: "75 cm" },
      { label: "Top thickness", value: "4 cm" },
      { label: "Seats", value: "6 to 8" },
      { label: "Weight", value: "68 kg" },
    ],
    materials: [
      "Solid white oak top and trestle ends",
      "Through-tenon stretcher locked with walnut wedges",
      "Natural or smoked matt hardwax oil",
      "Felt-lined glides for hard floors",
    ],
    leadTime: "Made to order in 8 to 10 weeks. We quote delivery to your address when you enquire, so you see the whole price before you decide.",
    leadTimeHighlight: "8 to 10 weeks",
    care: "Use placemats and trivets under hot dishes. Wipe spills with a damp cloth and dry the top at once. Re-oil every six months at first, and ease light marks out with fine sandpaper before you oil.",
    alt: "A long white oak dining table seen from one end, with a dark walnut wedge through the stretcher",
    metaTitle: "Fallow Table, a white oak dining table",
    metaDescription: "A 220 cm dining table in solid white oak on two trestle ends, locked with walnut wedges. Seats six to eight. Made to order by Teasel in 8 to 10 weeks.",
    ...pieceImages("fallow-table"),
  },
  {
    slug: "tansy-chair",
    name: "Tansy Chair",
    type: "Dining chair",
    cardLabel: "Tansy Chair",
    price: "$720",
    collection: "No. 1 · Gathering",
    priceNote: "Per chair. Sets of four on request.",
    description: [
      "A dining chair you stop noticing, in the best way. The Tansy Chair is light enough to pull out with one finger, and the seat is shaped with a shallow dish so you can stay at the table long after the plates are cleared.",
      "The wide back rail passes through each rear leg and ends in a small walnut plug that marks the joint. Sold singly or in sets of four, with an optional moss wool pad for the seat if you like a softer place to sit.",
    ],
    dimensions: [
      { label: "Height", value: "80 cm" },
      { label: "Width", value: "47 cm" },
      { label: "Depth", value: "52 cm" },
      { label: "Seat height", value: "45 cm" },
      { label: "Weight", value: "4.8 kg" },
    ],
    materials: [
      "Solid ash frame and shaped solid ash seat",
      "Through-tenon back rail with walnut plugs",
      "Optional moss wool seat pad",
      "Natural matt hardwax oil",
    ],
    leadTime: "Made to order in 6 to 8 weeks. Sets of four are cut from matched boards so the grain sits together.",
    leadTimeHighlight: "6 to 8 weeks",
    care: "Wipe with a soft, slightly damp cloth and dry straight away. Brush the wool pad lightly to lift dust and spot clean only. Re-oil the frame once a year, and check the joints now and then as the ash settles.",
    alt: "A pale ash dining chair with a wide bowed back rail and two small walnut plugs",
    metaTitle: "Tansy Chair, a light ash dining chair",
    metaDescription: "An ash dining chair with a dished seat and a through-tenon back rail marked by walnut plugs. Sold singly or in sets of four. Made to order in 6 to 8 weeks.",
    ...pieceImages("tansy-chair"),
  },
  {
    slug: "wren-board",
    name: "Wren Board",
    type: "Serving board",
    cardLabel: "Wren Board",
    price: "$110",
    collection: "No. 1 · Gathering",
    description: [
      "Bread, cheese, a handful of figs. The Wren Board is long and slim, so it runs down the middle of a table without crowding it, and the grain follows its full length for a surface that stays flat and easy to wipe.",
      "The handle narrows to a hole threaded with a loop of oatmeal linen cord, so the board can hang on a peg in the kitchen. Each one is cut from a single plank of walnut, so no two boards carry the same grain.",
    ],
    dimensions: [
      { label: "Length", value: "46 cm" },
      { label: "Width", value: "20 cm" },
      { label: "Thickness", value: "2.2 cm" },
      { label: "Weight", value: "1.1 kg" },
    ],
    materials: [
      "Solid walnut, cut from a single plank",
      "Food-safe natural oil finish",
      "Hand-knotted oatmeal linen cord",
    ],
    leadTime: "Usually made and sent in 2 to 3 weeks. Orders of four or more are made to order in 4 to 5 weeks.",
    leadTimeHighlight: "2 to 3 weeks",
    care: "Wash by hand in warm water with a little mild soap and stand it on its edge to dry. Never soak it or use a dishwasher. Rub in a food-safe oil when the surface starts to look pale or dry.",
    alt: "A long walnut serving board with a narrowing handle and a loop of oatmeal linen cord",
    metaTitle: "Wren Board, a walnut serving board",
    metaDescription: "A long, slim serving board cut from one plank of walnut, with a linen cord loop for hanging. Food safe oil finish. Usually made and sent in 2 to 3 weeks.",
    ...pieceImages("wren-board"),
  },
  {
    slug: "hollin-shelf",
    name: "Hollin Shelf",
    type: "Open shelf",
    cardLabel: "Hollin Shelf",
    price: "$1,480",
    collection: "No. 2 · Resting",
    description: [
      "Shelving you can take apart and carry to the next home. The Hollin Shelf is built with no screws or glue in its joints, only tenons and walnut wedges, so it comes down flat and goes back up when you need it.",
      "It stands open on every side, so light passes through and the room stays calm and easy to cross. Use the lower shelves for books and keep the top one for the handful of things you want to see every single day.",
    ],
    dimensions: [
      { label: "Height", value: "150 cm" },
      { label: "Width", value: "100 cm" },
      { label: "Depth", value: "32 cm" },
      { label: "Shelf spacing", value: "40 cm" },
      { label: "Weight", value: "38 kg" },
      { label: "Load per shelf", value: "25 kg" },
    ],
    materials: [
      "Solid ash end boards and shelves",
      "Tenon joinery locked with walnut wedges, no screws",
      "Natural matt hardwax oil",
      "Wall-fixing kit included",
    ],
    leadTime: "Made to order in 6 to 8 weeks. It arrives flat packed and goes together by hand, with every wedge tapped home.",
    leadTimeHighlight: "6 to 8 weeks",
    care: "Dust with a dry cloth. Spread weight evenly across each shelf and use the wall fixing supplied. When you move, tap the wedges out, carry the parts flat, and re-oil the ash once a year to keep it nourished.",
    alt: "A tall open ash shelf with four shelves, each tenon end crossed by a dark wedge",
    metaTitle: "Hollin Shelf, an open ash shelf",
    metaDescription: "A freestanding ash shelf held by tenons and walnut wedges, with no screws or glue in the joints. 150 cm high, 100 cm wide. Made to order in 6 to 8 weeks.",
    ...pieceImages("hollin-shelf"),
  },
  {
    slug: "bramble-table",
    name: "Bramble Table",
    type: "Side table",
    cardLabel: "Bramble Table",
    price: "$620",
    collection: "No. 2 · Resting",
    description: [
      "A small table with a calm weight to it. The Bramble Table has a honed limestone top big enough for a book, a cup and a lamp, and a pale ash frame that keeps the whole piece looking light in the corner.",
      "Four bronze pins lift the stone a few millimetres above the wood, leaving a thin line of shadow all the way round. The stone is natural, so each top carries its own pattern of fine fossil flecks and faint veining.",
    ],
    dimensions: [
      { label: "Height", value: "52 cm" },
      { label: "Top", value: "40 × 40 cm" },
      { label: "Stone thickness", value: "3 cm" },
      { label: "Frame", value: "32 × 32 cm" },
      { label: "Weight", value: "14 kg" },
    ],
    materials: [
      "Honed Jura limestone top, 3 cm thick",
      "Solid ash legs and frame",
      "Patinated bronze pins",
      "Natural matt hardwax oil on the ash",
    ],
    leadTime: "Made to order in 5 to 7 weeks. We choose each stone by hand, so the flecks on your top are its own.",
    leadTimeHighlight: "5 to 7 weeks",
    care: "Use coasters, and wipe spills from the stone straight away, especially wine, juice and citrus. Clean with a damp cloth and a pH-neutral stone cleaner. Re-oil the ash base once a year and reseal the limestone every two.",
    alt: "A small ash side table with a pale limestone top and a thin shadow gap below the stone",
    metaTitle: "Bramble Table, a limestone and ash side table",
    metaDescription: "A small side table with a honed Jura limestone top resting on bronze pins above a pale ash frame. 40 cm square, 52 cm high. Made to order in 5 to 7 weeks.",
    ...pieceImages("bramble-table"),
  },
  {
    slug: "moor-stool",
    name: "Moor Stool",
    type: "Footstool",
    cardLabel: "Moor Stool",
    price: "$480",
    collection: "No. 2 · Resting",
    description: [
      "A low seat that earns its place three ways. The Moor Stool is a footrest by the sofa, an extra seat when friends stay late, and a perch at the end of the bed where you sit to pull on your socks each morning.",
      "The linen pad sits inside a walnut frame, and the four legs rise through the corners so the round end grain shows on top. The pad is filled with firm natural latex, so it holds its shape and sits back up after use.",
    ],
    dimensions: [
      { label: "Height", value: "40 cm" },
      { label: "Width", value: "50 cm" },
      { label: "Depth", value: "38 cm" },
      { label: "Pad crown", value: "4 cm" },
      { label: "Weight", value: "4.5 kg" },
    ],
    materials: [
      "Solid walnut frame and turned legs",
      "Oatmeal Irish linen over natural latex",
      "Through-tenon legs, finished flush",
      "Natural matt hardwax oil",
    ],
    leadTime: "Made to order in 4 to 6 weeks. The linen pad is sewn in the workshop and fitted before it ships.",
    leadTimeHighlight: "4 to 6 weeks",
    care: "Brush the linen with a soft brush and blot spills with a clean damp cloth, never rub. Rotate the pad now and then so it wears evenly. Dust the walnut and refresh the oil once a year to keep it rich.",
    alt: "A low walnut stool with a crowned oatmeal linen pad and four round leg ends on top",
    metaTitle: "Moor Stool, a walnut and linen footstool",
    metaDescription: "A low walnut footstool with an oatmeal linen pad and legs that show their round end grain on top. Footrest, extra seat or bedside perch. Made in 4 to 6 weeks.",
    ...pieceImages("moor-stool"),
  },
  {
    slug: "furrow-bench",
    name: "Furrow Bench",
    type: "Bench",
    cardLabel: "Furrow Bench",
    price: "$890",
    collection: "No. 3 · Arriving",
    description: [
      "Somewhere to sit at the door, and somewhere to put the bag down. The Furrow Bench is long enough for two people to pull on boots side by side, and low enough to tuck beneath a window or a row of coats.",
      "Three shallow grooves, cut by hand, run the length of the seat, like rows in a ploughed field. They give the eye lines to follow and your hand something to find, so the thick oak reads light instead of heavy.",
    ],
    dimensions: [
      { label: "Length", value: "130 cm" },
      { label: "Depth", value: "38 cm" },
      { label: "Height", value: "46 cm" },
      { label: "Seat thickness", value: "4.5 cm" },
      { label: "Seats", value: "2 to 3" },
      { label: "Weight", value: "22 kg" },
    ],
    materials: [
      "Solid white oak seat and end panels",
      "Sliding dovetail joints, no metal fixings",
      "Natural or smoked matt hardwax oil",
      "Felt pads on the feet",
    ],
    leadTime: "Made to order in 5 to 7 weeks. Custom lengths up to 180 cm are available on request, priced to length.",
    leadTimeHighlight: "5 to 7 weeks",
    care: "Wipe with a soft, slightly damp cloth and dry. Clear dust from the grooves with a soft brush or a dry cloth. Keep away from radiators and strong sun for long periods, and re-oil once or twice a year.",
    alt: "A low white oak bench with three shallow grooves along the seat and windowed end panels",
    metaTitle: "Furrow Bench, a white oak entry bench",
    metaDescription: "A 130 cm white oak bench with three grooves cut along the seat and sliding dovetail joints. Room for two to pull on boots. Made to order in 5 to 7 weeks.",
    ...pieceImages("furrow-bench"),
  },
  {
    slug: "verge-console",
    name: "Verge Console",
    type: "Console",
    cardLabel: "Verge Console",
    price: "$1,760",
    collection: "No. 3 · Arriving",
    description: [
      "Keys, post, a lamp and a bowl for whatever lives by the door. The Verge Console is slim enough for a narrow hall, and its single wide drawer keeps the things you need close without leaving them out on show.",
      "The drawer front is cut from the same board as the top, so the walnut grain carries on unbroken across the gap. A bronze lined finger pull runs along the lower edge and darkens gently with every touch, year after year.",
    ],
    dimensions: [
      { label: "Width", value: "150 cm" },
      { label: "Depth", value: "32 cm" },
      { label: "Height", value: "80 cm" },
      { label: "Drawer interior", value: "90 × 24 × 5 cm" },
      { label: "Weight", value: "24 kg" },
    ],
    materials: [
      "Solid walnut top, frame and drawer front",
      "Dovetailed white oak drawer box",
      "Patinated bronze lined finger pull",
      "Satin hardwax oil, with adjustable feet",
    ],
    leadTime: "Made to order in 7 to 9 weeks. The drawer is fitted and tested here before the console is packed.",
    leadTimeHighlight: "7 to 9 weeks",
    care: "Dust with a dry cloth and wipe the walnut with a barely damp one. Keep lamps and plants on a mat. Leave the bronze alone and it will darken and soften; a little wax brings it back. Re-oil once a year.",
    alt: "A slim walnut console with one long drawer whose grain runs on from the top",
    metaTitle: "Verge Console, a slim walnut console",
    metaDescription: "A slim walnut console, 150 cm wide, with one wide drawer cut from the same board as the top and a bronze lined finger pull. Made to order in 7 to 9 weeks.",
    ...pieceImages("verge-console"),
  },
  {
    slug: "linnet-rail",
    name: "Linnet Rail",
    type: "Wall peg rail",
    cardLabel: "Linnet Rail",
    price: "$260",
    collection: "No. 3 · Arriving",
    description: [
      "Coats, bags, a scarf for the walk back out into the cold. The Linnet Rail holds five pegs along a slim, straight ash board, and the pegs tilt upward so whatever you hang stays put instead of sliding off the end.",
      "Each walnut peg is capped with a small disc of bronze that deepens in colour with use. Fix the rail at shoulder height, or lower for children, and it will do its quiet job in the hall for many years to come.",
    ],
    dimensions: [
      { label: "Length", value: "100 cm" },
      { label: "Height", value: "12 cm" },
      { label: "Peg length", value: "11 cm" },
      { label: "Pegs", value: "5" },
      { label: "Load per peg", value: "5 kg" },
      { label: "Weight", value: "1.9 kg" },
    ],
    materials: [
      "Solid ash rail with turned walnut pegs",
      "Patinated bronze peg caps",
      "Concealed wall cleat and fixings included",
      "Natural matt hardwax oil",
    ],
    leadTime: "Made to order in 3 to 4 weeks. It ships with a concealed wall cleat and fixings for most walls.",
    leadTimeHighlight: "3 to 4 weeks",
    care: "Dust with a dry cloth. Hang coats and bags of ordinary weight only, up to 5 kg per peg, and use the fixings that suit your wall. Let the bronze caps darken as they will, and re-oil the wood once a year.",
    alt: "A pale ash peg rail on a plaster wall, five walnut pegs with bronze caps, a coat on two",
    metaTitle: "Linnet Rail, an ash peg rail with bronze caps",
    metaDescription: "A 100 cm ash peg rail with five tilted walnut pegs, each capped in patinated bronze. Hangs on a concealed cleat, so no screws show. Made in 3 to 4 weeks.",
    ...pieceImages("linnet-rail"),
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/**
 * Pieces that sit near this one: the rest of its collection first (in shop order), then the closest
 * neighbours by position, so a piece never lists itself and every page offers a different set.
 */
export function getRelatedProducts(slug: string, count = 3): Product[] {
  const index = products.findIndex((product) => product.slug === slug);
  if (index === -1) return products.slice(0, count);
  const current = products[index];
  return products
    .filter((product) => product.slug !== slug)
    .map((product) => ({
      product,
      rank:
        (product.collection === current.collection ? 0 : 100) +
        Math.abs(products.indexOf(product) - index),
    }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, count)
    .map(({ product }) => product);
}
