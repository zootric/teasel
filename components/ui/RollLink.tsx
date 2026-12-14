import Link from "next/link";

type RollLinkProps = {
  href: string;
  children: string;
  className?: string;
  /** Classes for the resting label. */
  restClassName?: string;
  /** Classes for the revealed copy, which is also the resting label of the current page. */
  hoverClassName?: string;
  current?: boolean;
  onClick?: () => void;
};

/**
 * Navigation link. On hover or focus the label rolls up to a duplicate in full ink (600 ms, ease-quiet).
 * Under reduced motion the roll is replaced by a colour change (the global rule shortens the transition).
 * The tap target is extended to 44 px with an invisible pseudo element, so the bar keeps the source's compact height; the current page shows its label at full strength.
 */
export function RollLink({
  href,
  children,
  className = "",
  restClassName = "",
  hoverClassName = "",
  current,
  onClick,
}: RollLinkProps) {
  const roll =
    "block transition-transform duration-(--motion-nav-roll-duration) ease-quiet group-hover:-translate-y-full group-focus-visible:-translate-y-full";
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={`group relative inline-flex p-0.5 type-nav before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className={`${roll} ${current ? hoverClassName : restClassName}`}>{children}</span>
        <span aria-hidden="true" className={`${roll} absolute inset-x-0 top-full ${hoverClassName}`}>
          {children}
        </span>
      </span>
    </Link>
  );
}
