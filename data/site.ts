export const contactEmail = "hello@teasel-studio.com";

export type NavLink = { label: string; href: string };

export const headerNavLeft: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Studio", href: "/about" },
];

export const headerNavRight: NavLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Notes", href: "/blog" },
];

export const footerNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Studio", href: "/about" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Notes", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** Invented for the demo. Check for a real match before a sold version uses it. */
export const studio = {
  name: "Teasel Studio",
  address: "The Old Creamery, 12 Tanner's Row, Linton Falls, Ontario",
  hours:
    "Visits by appointment, Thursday to Saturday, 10 am to 4 pm. Sunday to Wednesday the workshop is closed to visitors, because that is when the cutting happens.",
  email: contactEmail,
  phone: null as string | null,
  footerLine: "© 2026 Teasel Studio, Linton Falls",
};

export const materials = [
  {
    name: "Walnut",
    lines: [
      "Deep brown with fine, straight grain.",
      "Cut for boards, stools and pegs.",
    ],
    image: "/images/home/material-walnut.webp",
    alt: "A walnut board, end grain and face grain, under raking light",
  },
  {
    name: "Ash",
    lines: [
      "Pale straw colour, open cathedral grain.",
      "Light in the hand, strong in a joint.",
    ],
    image: "/images/home/material-ash.webp",
    alt: "An ash board with open cathedral grain and a thin line of darker late wood",
  },
  {
    name: "Limestone",
    lines: [
      "Honed Jura limestone, warm pale grey.",
      "Each top carries its own fossil flecks.",
    ],
    image: "/images/home/material-limestone.webp",
    alt: "A honed limestone slab with fine dark fossil flecks, matte, beside an oak edge",
  },
];

/** Images and alt text used on the home page. */
export const homeImages = {
  hero: {
    src: "/images/home/teasel-hero.webp",
    alt: "Low evening sun across a white oak table in a dark, warm room",
  },
  statement: {
    src: "/images/home/teasel-statement.webp",
    alt: "A walnut stool with a linen pad, seen close, beside a plaster wall",
  },
  rooms: {
    src: "/images/home/teasel-rooms.webp",
    alt: "A walnut stool and a pale ash shelf in a sunlit corner, linen cushion on the floor",
  },
};

/** Images for pages whose files are generated later, at these exact paths. */
export const pageImages = {
  about: [
    "/images/about/teasel-1.webp",
    "/images/about/teasel-2.webp",
    "/images/about/teasel-3.webp",
  ],
  contact: "/images/contact/teasel-contact.webp",
  notFound: "/images/not-found/teasel-404.webp",
  footerNewsletter: {
    src: "/images/footer/teasel-newsletter.webp",
    alt: "An oak bench and a linen cushion beneath a window in low evening light",
  },
  og: {
    src: "/images/brand/og.png",
    alt: "A white oak table in low evening light, with the word teasel beneath",
  },
};

/** Common Ground pieces featured on the home page, one for each room. */
export const commonGroundSlugs = [
  "fallow-table",
  "hollin-shelf",
  "furrow-bench",
];

/** The first three pieces, shown under "Pieces that sit nearby". */
export const relatedProductSlugs = [
  "fallow-table",
  "tansy-chair",
  "wren-board",
];

export const relatedArticleSlugs = [
  "joints-you-can-see",
  "how-to-look-after-oiled-wood",
  "a-hallway-that-says-you-are-home",
];
