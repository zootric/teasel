"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/layout/Wordmark";

/** Longer than the 1160 ms CSS sequence, so the overlay is only removed once it has finished. */
const REMOVE_AFTER_MS = 1300;

/**
 * Session intro: the wordmark in lamplight on walnut fades and rises in (520 ms), then the overlay lifts
 * away (600 ms), 1.16 s in all. The page renders underneath from the first paint, so LCP is never held, and
 * the overlay never takes pointer events. Whether it plays is decided before paint by the script in
 * app/layout.tsx (class "intro" on html, once per session, never under reduced motion); on repeat visits
 * the markup is hidden by CSS and removed here. Without JavaScript it never shows.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const playing = root.classList.contains("intro");
    const timer = window.setTimeout(
      () => {
        root.classList.remove("intro");
        setDone(true);
      },
      playing ? REMOVE_AFTER_MS : 0,
    );
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;
  return (
    <div aria-hidden="true" className="intro-overlay" data-surface="dark">
      <Wordmark label="" className="intro-word h-auto w-[min(46vw,220px)] text-lamplight" />
    </div>
  );
}
