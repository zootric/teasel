import Link from "next/link";

type RollLinkProps = {
  href: string;
  children: string;
  className?: string;
  /** Classes for the resting label. */
  restClassName?: string;
  /** Classes for the hovered label, which is also the resting label of the current page. */
  hoverClassName?: string;
  current?: boolean;
  onClick?: () => void;
};

/**
 * Navigation link. On hover or focus a 1 px underline draws from the left and the label deepens to full ink
 * (500 ms, ease-quiet, fine pointers only for hover; focus-visible always). The current page keeps the line
 * drawn. Under reduced motion the line simply appears. The tap target is extended to 44 px with an invisible
 * pseudo element, so the bar keeps the source's compact height.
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
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={`nav-link group relative inline-flex p-0.5 type-nav before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] ${className}`}
    >
      <span className="nav-link-label relative grid pb-1">
        <span className={`[grid-area:1/1] ${current ? hoverClassName : restClassName}`}>{children}</span>
        <span aria-hidden="true" className={`nav-link-deep [grid-area:1/1] ${hoverClassName}`}>
          {children}
        </span>
      </span>
    </Link>
  );
}
