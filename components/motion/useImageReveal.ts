"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Image reveal state for photographs that start below the fold. Returns a ref for the image and
 * data-shown: undefined until mounted (so the server render and anything in the first viewport paint at
 * once, for LCP), false while waiting below the fold, true once 25 percent of the frame has been seen.
 * Images inside a .reveal block are left to that block, so nothing fades twice.
 */
export function useImageReveal(enabled: boolean) {
  const ref = useRef<HTMLImageElement>(null);
  const [shown, setShown] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) return;
    if (node.closest(".reveal")) return;
    const frame = node.parentElement ?? node;
    if (frame.getBoundingClientRect().top < window.innerHeight) return;
    setShown(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, shown };
}
