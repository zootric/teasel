import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

type LinkifyProps = AnchorProps & {
  href: string;
  children: ReactNode;
  /** Force a plain anchor that opens in a new tab. Detected automatically for http(s) addresses. */
  external?: boolean;
};

/** True for addresses that must not go through the client router: other sites, mailto and tel. */
export function isOutbound(href: string) {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/**
 * Internal paths render a next/link, everything else a plain anchor. Only http(s) addresses open in a
 * new tab, with the safe rel. Shared by Button and TextLink so they behave the same way.
 */
export function Linkify({ href, external, children, ...rest }: LinkifyProps) {
  if (external || isOutbound(href)) {
    const newTab = external || /^(https?:)?\/\//.test(href);
    return (
      <a href={href} {...rest} {...(newTab ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
