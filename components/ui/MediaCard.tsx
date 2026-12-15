import Link from "next/link";
import { ExpandIcon } from "@/components/icons";
import { MediaImage } from "./MediaImage";

type Aspect = "4/5" | "3/2" | "1/1" | "2/3" | "4/3";

const ASPECT_CLASS: Record<Aspect, string> = {
  "4/5": "aspect-[4/5]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "2/3": "aspect-[2/3]",
  "4/3": "aspect-[4/3]",
};

type MediaCardProps = {
  image: string;
  alt: string;
  title: string;
  description?: string;
  /** Extra classes for the description line (e.g. a narrower measure). */
  descriptionClassName?: string;
  /** Show the underlined "View" affordance at the right of the label. */
  showView?: boolean;
  /** Keep the label visible instead of revealing it on hover. */
  staticLabel?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Preload the photograph (the page's first, likely LCP, image only). */
  preload?: boolean;
  /** Optional extra: price in Fragment Mono at the right of the label (replaces "View"). */
  price?: string;
  /** Optional extra: a small muted line under the title, for example the collection. */
  meta?: string;
  /** Optional extra: fixes the card's shape. The source card takes its shape from `className`. */
  aspect?: Aspect;
  /** Optional extra for gallery frames: no label, and an Expand icon bottom right. */
  hideCaption?: boolean;
};

/**
 * The source card: a full bleed photograph with rounded corners. On hover (fine pointer, 810 px and up)
 * the photo blurs under a walnut veil and a lamplight label panel slides up from the bottom edge; on
 * phones and touch the label is always shown. The card's size comes from `className` (aspect and width),
 * as in the source.
 */
export function MediaCard({
  image,
  alt,
  title,
  description,
  descriptionClassName = "max-w-[405px]",
  showView = false,
  staticLabel = false,
  href,
  onClick,
  className = "",
  sizes,
  priority,
  preload,
  price,
  meta,
  aspect,
  hideCaption = false,
}: MediaCardProps) {
  const interactive = Boolean(href || onClick);
  const reveal = interactive && !staticLabel && !hideCaption;
  const trailing = price ? (
    <span className="type-price shrink-0 font-sans tabular-nums text-ink">{price}</span>
  ) : showView ? (
    <span className="type-small shrink-0 border-b border-current pb-0.5 text-muted">View</span>
  ) : null;

  const body = (
    <>
      <MediaImage src={image} alt={hideCaption ? alt : alt === title ? "" : alt} sizes={sizes} priority={priority} preload={preload} />
      {reveal && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[rgb(58_42_31/0.22)] opacity-0 backdrop-blur-[4px] transition-opacity duration-(--motion-card-duration) ease-quiet hover-reveal:group-hover:opacity-100 hover-reveal:group-focus-visible:opacity-100"
        />
      )}
      {hideCaption ? (
        interactive && (
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 grid size-8 place-items-center rounded bg-surface text-foreground hover-reveal:opacity-0 hover-reveal:transition-opacity hover-reveal:duration-(--duration-fast) hover-reveal:group-hover:opacity-100 hover-reveal:group-focus-visible:opacity-100"
          >
            <ExpandIcon size={20} />
          </span>
        )
      ) : (
        <span
          className={`absolute bottom-4 flex items-start justify-between gap-4 rounded bg-surface p-2 text-foreground transition-transform duration-(--motion-card-duration) ease-quiet ${
            showView ? "inset-x-4 tablet:inset-x-[5%]" : "inset-x-4"
          } ${
            reveal
              ? "hover-reveal:translate-y-[calc(100%+44px)] hover-reveal:group-hover:translate-y-0 hover-reveal:group-focus-visible:translate-y-0"
              : ""
          }`}
        >
          <span className="flex min-w-0 flex-col gap-2">
            <span className="type-label">{title}</span>
            {meta && <span className="type-small text-muted">{meta}</span>}
            {description && <span className={`type-small media-card-desc text-muted ${descriptionClassName}`}>{description}</span>}
          </span>
          {trailing}
        </span>
      )}
    </>
  );

  const classes = `group media-zoom relative block overflow-hidden rounded-lg bg-raised ${aspect ? ASPECT_CLASS[aspect] : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${classes} w-full text-left`} aria-haspopup="dialog">
        {body}
      </button>
    );
  }
  return <div className={classes}>{body}</div>;
}
