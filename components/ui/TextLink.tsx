import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { Linkify } from "./linkify";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Sits inside a sentence or a caption: drops the 44 px tap height that standalone links carry. */
  inline?: boolean;
  external?: boolean;
  onClick?: () => void;
};

/**
 * The source's small uppercase text link, no arrow: the colour of the text around it, a 1 px hairline underline 4 px
 * below the label that draws to full strength from the left on hover and focus (scaleX, 400 ms).
 * No arrow glyph is ever appended. Only outbound http(s) links take the up and right icon, on its own.
 * Standalone links are uppercase with a 44 px tap target; pass `inline` inside running text for a sentence case underlined link.
 */
export function TextLink({ href, children, className = "", inline, external, onClick }: TextLinkProps) {
  const outbound = external || /^(https?:)?\/\//.test(href);
  return (
    <Linkify
      href={href}
      external={external}
      onClick={onClick}
      className={`text-link ${inline ? "text-link-inline" : ""} ${className}`}
    >
      <span className="text-link-label">{children}</span>
      {outbound ? <ArrowUpRightIcon size={16} className="text-link-icon" /> : null}
    </Linkify>
  );
}
