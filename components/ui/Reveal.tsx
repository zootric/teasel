"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
  /** Distance in px the element would rise while fading in. The rise is scaled by --motion-reveal-scale. */
  offset?: number;
  /** Position in a grid row. Each step adds --motion-row-stagger (80 ms), capped at three steps (240 ms). */
  index?: number;
};

/**
 * Fades an element up into place the first time half of it enters the viewport (900 ms, ease-quiet).
 * Elements taller than twice the viewport reveal at 10 percent so they can never stay hidden.
 * Content already in the first viewport is never hidden, so it paints with the HTML and never waits for
 * JavaScript (fast LCP). Only elements that start below the fold are hidden on mount and fade in on scroll.
 * Under reduced motion, and without JavaScript, the element is simply shown (globals.css and layout noscript).
 */
export function Reveal({ children, as: Tag = "div", className = "", offset = 30, index = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    setShown(false);
    const threshold = node.offsetHeight > window.innerHeight * 2 ? 0.1 : 0.5;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${className}`}
      data-shown={shown}
      style={
        {
          "--reveal-y": `${offset}px`,
          transitionDelay: index > 0 ? `calc(${Math.min(index, 3)} * var(--motion-row-stagger))` : undefined,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
