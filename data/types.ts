export type Dimension = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  price: string;
  collection: string;
  /** Hero image shown on the shop grid and detail page. */
  image: string;
  /** Secondary images shown in the detail-page gallery strip. */
  gallery: string[];
  description: string[];
  dimensions: Dimension[];
  materials: string[];
  leadTime: string;
  /** Portion of `leadTime` rendered in bold. */
  leadTimeHighlight: string;
  care: string;
  /** Product type shown in the metadata, for example "Dining table". */
  type: string;
  /** Short label for the shop card, set in capitals by CSS. */
  cardLabel: string;
  /** Alt text for the main image. */
  alt: string;
  /** Page title for the product route (the site template adds "· Teasel"). */
  metaTitle: string;
  metaDescription: string;
  /** Small note shown under the price, when a piece needs one. */
  priceNote?: string;
};

export type InlineText = { text: string; bold?: boolean };

export type ArticleBlock =
  | { type: "paragraph" | "quote" | "h2" | "h3"; content: InlineText[] }
  | { type: "list"; ordered?: boolean; items: InlineText[][] }
  | { type: "image"; src: string; alt: string; width: number; height: number };

export type Author = { name: string; role: string; avatar: string; bio?: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: Author;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  /** For example "3 min read". */
  readTime: string;
  image: string;
  body: ArticleBlock[];
};

export type LookbookCategory =
  | "The table"
  | "The corner"
  | "The door"
  | "The bench";

export type LookbookEntry = {
  title: string;
  /** The room this tile belongs to. */
  category: LookbookCategory;
  /** The room line shown with the group, taken from `roomLines`. */
  room: string;
  /** Shown in the lightbox, and used as the image alt text. */
  caption: string;
  image: string;
};
