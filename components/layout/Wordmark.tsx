import { WORDMARK_HEIGHT, WORDMARK_PATHS, WORDMARK_VIEWBOX, WORDMARK_WIDTH } from "./wordmark-paths";

type WordmarkProps = {
  className?: string;
  /** Accessible name. Pass an empty string when the wordmark sits inside a link that already has a name. */
  label?: string;
};

/**
 * The Teasel wordmark as one static inline SVG, filled with the current text colour.
 * Use text-ink on oatmeal and mats, text-lamplight (text-cream) on walnut. Never recolour outside those two
 * and never set the word in live text (BRAND.md section 2).
 */
export function Wordmark({ className = "", label = "Teasel" }: WordmarkProps) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      width={WORDMARK_WIDTH}
      height={WORDMARK_HEIGHT}
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={className}
    >
      {WORDMARK_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
