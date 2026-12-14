"use client";

import { useEffect, useRef, useState } from "react";

type ScrollRevealTextProps = {
  text: string;
  className?: string;
};

const UNLIT = "color-mix(in srgb, var(--color-ink) 18%, transparent)";

/**
 * Statement copy whose words fill from 10 percent to full ink, one by one, as the block scrolls through the
 * viewport (DESIGN.md 6.2): the first word starts as the block enters at 90 percent of the viewport height and
 * the last is inked when the block's bottom edge reaches 35 percent. Each word's colour moves over 400 ms.
 * Under reduced motion there is no scroll link: the whole statement is inked from the first paint.
 */
export function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const [lit, setLit] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || still) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const distance = vh * 0.55 + rect.height;
      const progress = Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / distance));
      setLit(Math.round(progress * words.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [words.length, still]);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="transition-colors ease-quiet"
          style={{
            color: still || i < lit ? "var(--color-ink)" : UNLIT,
            transitionDuration: still ? "0ms" : "var(--motion-wordfill-duration)",
          }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
