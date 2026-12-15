import type { LookbookCategory, LookbookEntry } from "./types";

export const lookbookCategories: ("All" | LookbookCategory)[] = [
  "All",
  "The table",
  "The corner",
  "The door",
  "The bench",
];

/** One line per room, shown with its group of tiles. */
export const roomLines: Record<LookbookCategory, string> = {
  "The table": "The dining table, its chairs and a serving board.",
  "The corner": "An open shelf, a side table and a footstool.",
  "The door": "A bench, a peg rail and a console for the hall.",
  "The bench": "Marking and fitting the joints before a piece is oiled.",
};

export const lookbook: LookbookEntry[] = [
  {
    title: "Sunday, set for eight",
    category: "The table",
    room: roomLines["The table"],
    caption: "The Fallow Table laid for lunch, with late sun along the white oak top.",
    image: "/images/lookbook/teasel-01.webp",
  },
  {
    title: "Tansy Chairs at the table",
    category: "The table",
    room: roomLines["The table"],
    caption: "Four Tansy Chairs pushed back from the table after a meal.",
    image: "/images/lookbook/teasel-02.webp",
  },
  {
    title: "Wren Board with bread",
    category: "The table",
    room: roomLines["The table"],
    caption: "The Wren Board in the middle of the table, with bread and figs on the walnut.",
    image: "/images/lookbook/teasel-03.webp",
  },
  {
    title: "Hollin Shelf by the window",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Hollin Shelf, open on every side, with light passing through the ash.",
    image: "/images/lookbook/teasel-04.webp",
  },
  {
    title: "Bramble Table and sofa",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Bramble Table at arm's length from the sofa, a cup on the limestone.",
    image: "/images/lookbook/teasel-05.webp",
  },
  {
    title: "Moor Stool by the armchair",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Moor Stool pulled up to an armchair, its linen pad catching the light.",
    image: "/images/lookbook/teasel-06.webp",
  },
  {
    title: "Furrow Bench and Linnet Rail",
    category: "The door",
    room: roomLines["The door"],
    caption: "The Furrow Bench beneath the Linnet Rail, with a coat on one peg and a bag on another.",
    image: "/images/lookbook/teasel-07.webp",
  },
  {
    title: "Verge Console in the hall",
    category: "The door",
    room: roomLines["The door"],
    caption: "The Verge Console in a narrow hall, with one lamp on top and the drawer a little open.",
    image: "/images/lookbook/teasel-08.webp",
  },
  {
    title: "Marking the tenon",
    category: "The bench",
    room: roomLines["The bench"],
    caption: "A pencil line across oak end grain, where the next joint will be cut.",
    image: "/images/lookbook/teasel-09.webp",
  },
  {
    title: "Walnut wedges",
    category: "The bench",
    room: roomLines["The bench"],
    caption: "Walnut wedges laid out on the bench, each shaped to fit one joint.",
    image: "/images/lookbook/teasel-10.webp",
  },
];
