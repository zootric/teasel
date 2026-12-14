import type { ReactElement, SVGProps } from "react";

/**
 * Teasel icon set.
 *
 * Drawn for this site, not taken from a stock set. Every glyph sits on a 24 px grid with a 2 px live-area
 * margin, 1.5 px strokes, square caps and mitred joins, so the terminals match the flat cuts of
 * Hanken Grotesk. Strokes are never filled, never rounded and never gradient.
 *
 * Sizes: 16 (inline with copy), 20 (controls), 24 (default). The stroke scales with the size, so the
 * 1.5 px stroke is 1 px at 16 and 1.25 px at 20. Colour is `currentColor`.
 * Spec and usage rules: docs/revamp/DESIGN.md, section 11.
 */

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children" | "viewBox" | "width" | "height"> & {
  /** Rendered size in px. The artwork is always drawn on 24. */
  size?: 16 | 20 | 24 | number;
  /** Accessible name. Leave out for decorative icons, which are hidden from assistive technology. */
  title?: string;
};

const shapes = {
  /** Open or leave the page. Replaces the source's 8 px arrow. */
  ArrowUpRight: <path d="M7 17L17 7M8 7h9v9" />,
  ArrowRight: <path d="M4 12h16M14 6l6 6-6 6" />,
  ArrowLeft: <path d="M20 12H4M10 6l-6 6 6 6" />,
  ChevronLeft: <path d="M15 5l-7 7 7 7" />,
  ChevronRight: <path d="M9 5l7 7-7 7" />,
  ChevronDown: <path d="M5 9l7 7 7-7" />,
  /** Phone menu, closed. Three bars like the source, on the new grid. */
  Menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  /** Phone menu, open, and the lightbox close control. */
  Close: <path d="M5 5l14 14M19 5L5 19" />,
  Plus: <path d="M12 5v14M5 12h14" />,
  Minus: <path d="M5 12h14" />,
  /** Success. */
  Check: <path d="M4 12l5 5L20 6" />,
  /** Error and warning. A flat triangle with a bar and a dot. */
  Alert: <path d="M12 3l10 17H2zM12 10v5M12 17.5v1" />,
  Search: <path d="M4 10.5a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0M15.5 15.5L21 21" />,
  /** Enquiry bag, for the phone cart panel. */
  Bag: <path d="M4 8h16l1 13H3zM8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />,
  /** Dimensions in the spec ledger. */
  Ruler: <path d="M2 8h20v8H2zM6 8v4M10 8v3M14 8v4M18 8v3" />,
  Mail: <path d="M3 5h18v14H3zM3 5l9 8 9-8" />,
  /** Open a photograph in the lightbox. */
  Expand: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
} satisfies Record<string, ReactElement>;

export type IconName = keyof typeof shapes;

function createIcon(name: IconName) {
  const shape = shapes[name];
  function Icon({ size = 24, title, ...rest }: IconProps) {
    return (
      <svg
        {...rest}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit={10}
        role={title ? "img" : undefined}
        aria-hidden={title ? undefined : true}
        focusable="false"
      >
        {title ? <title>{title}</title> : null}
        {shape}
      </svg>
    );
  }
  Icon.displayName = `${name}Icon`;
  return Icon;
}

export const ArrowUpRightIcon = createIcon("ArrowUpRight");
export const ArrowRightIcon = createIcon("ArrowRight");
export const ArrowLeftIcon = createIcon("ArrowLeft");
export const ChevronLeftIcon = createIcon("ChevronLeft");
export const ChevronRightIcon = createIcon("ChevronRight");
export const ChevronDownIcon = createIcon("ChevronDown");
export const MenuIcon = createIcon("Menu");
export const CloseIcon = createIcon("Close");
export const PlusIcon = createIcon("Plus");
export const MinusIcon = createIcon("Minus");
export const CheckIcon = createIcon("Check");
export const AlertIcon = createIcon("Alert");
export const SearchIcon = createIcon("Search");
export const BagIcon = createIcon("Bag");
export const RulerIcon = createIcon("Ruler");
export const MailIcon = createIcon("Mail");
export const ExpandIcon = createIcon("Expand");

/** Every icon by name, for the spec sheet and for dynamic lookups. */
export const icons = {
  ArrowUpRight: ArrowUpRightIcon,
  ArrowRight: ArrowRightIcon,
  ArrowLeft: ArrowLeftIcon,
  ChevronLeft: ChevronLeftIcon,
  ChevronRight: ChevronRightIcon,
  ChevronDown: ChevronDownIcon,
  Menu: MenuIcon,
  Close: CloseIcon,
  Plus: PlusIcon,
  Minus: MinusIcon,
  Check: CheckIcon,
  Alert: AlertIcon,
  Search: SearchIcon,
  Bag: BagIcon,
  Ruler: RulerIcon,
  Mail: MailIcon,
  Expand: ExpandIcon,
} as const satisfies Record<IconName, (props: IconProps) => ReactElement>;
