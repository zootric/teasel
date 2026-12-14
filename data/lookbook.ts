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
  "The table": "Where the last light lands and the long meal runs late.",
  "The corner": "A shelf, a small table and somewhere to put your feet.",
  "The door": "Boots, keys and coats, sorted before you have taken your hat off.",
  "The bench": "Where each piece starts: marking, cutting and fitting.",
};

export const lookbook: LookbookEntry[] = [
  {
    title: "Sunday, set for eight",
    category: "The table",
    room: roomLines["The table"],
    caption: "The Fallow Table laid for a long lunch, the late sun reaching the far end.",
    image: "/images/lookbook/teasel-01.webp",
  },
  {
    title: "The last chair out",
    category: "The table",
    room: roomLines["The table"],
    caption: "Four Tansy Chairs pushed back, the plates cleared, nobody in a hurry.",
    image: "/images/lookbook/teasel-02.webp",
  },
  {
    title: "Bread on walnut",
    category: "The table",
    room: roomLines["The table"],
    caption: "The Wren Board in the middle of the table, bread and figs along its grain.",
    image: "/images/lookbook/teasel-03.webp",
  },
  {
    title: "Shelf by the window",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Hollin Shelf standing open on every side, with light passing through it.",
    image: "/images/lookbook/teasel-04.webp",
  },
  {
    title: "A cup, a book, a lamp",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Bramble Table at arm's length from the sofa, cool stone under a cup.",
    image: "/images/lookbook/teasel-05.webp",
  },
  {
    title: "Feet up, finally",
    category: "The corner",
    room: roomLines["The corner"],
    caption: "The Moor Stool pulled up to an armchair at the end of the day.",
    image: "/images/lookbook/teasel-06.webp",
  },
  {
    title: "Boots off, bag down",
    category: "The door",
    room: roomLines["The door"],
    caption: "The Furrow Bench beneath the Linnet Rail, a coat on one peg and a bag on another.",
    image: "/images/lookbook/teasel-07.webp",
  },
  {
    title: "Keys in the drawer",
    category: "The door",
    room: roomLines["The door"],
    caption: "The Verge Console in a narrow hall, one lamp on top and the drawer left a little open.",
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
    title: "Wedges, ready to drive",
    category: "The bench",
    room: roomLines["The bench"],
    caption: "Walnut wedges laid out on the bench, each one shaped to fit a single joint.",
    image: "/images/lookbook/teasel-10.webp",
  },
];
