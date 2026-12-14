"use client";

import Link from "next/link";
import { useEffect } from "react";
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "./wordmark-paths";

type BrandLogoProps = {
  className?: string;
  onClick?: () => void;
};

/**
 * Header wordmark, a link home. The six letters are stacked inline SVGs so each can carry its own blur
 * (CSS filter on a path is unreliable in Safari). On the home page, once per session, the letters set
 * one by one (BRAND.md section 4). The reveal is pure CSS, switched on before first paint by the inline
 * script in app/layout.tsx via html[data-logo-reveal], so it never waits for hydration and the word is
 * always present without JavaScript. This component only clears the flag once the reveal is over.
 */
export function BrandLogo({ className = "", onClick }: BrandLogoProps) {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-logo-reveal")) return;
    const timer = window.setTimeout(() => root.removeAttribute("data-logo-reveal"), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Teasel, home"
      className={`relative inline-flex items-center p-0.5 before:absolute before:-inset-y-2 before:inset-x-0 before:content-[''] ${className}`}
    >
      <span className="relative block aspect-[4160/1494] h-6 tablet:h-7" aria-hidden="true">
        {WORDMARK_PATHS.map((d, i) => (
          <svg
            key={i}
            viewBox={WORDMARK_VIEWBOX}
            fill="currentColor"
            focusable="false"
            className="logo-glyph absolute inset-0 size-full"
            style={{ "--i": i } as React.CSSProperties}
          >
            <path d={d} />
          </svg>
        ))}
      </span>
    </Link>
  );
}
