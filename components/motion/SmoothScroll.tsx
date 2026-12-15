"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Smooth wheel scrolling for the whole site (Lenis). Native touch scrolling is left alone, in-page anchors
 * scroll through Lenis (targets keep their own scroll-margin-top), and nothing runs under prefers-reduced-motion. Lenis drives the real window scroll,
 * so scroll listeners and IntersectionObserver reveals keep working. Any component that locks the page by
 * setting overflow hidden on the body (the lightbox) also pauses Lenis while it is open.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let observer: MutationObserver | null = null;

    const syncLock = () => {
      if (!lenis) return;
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        autoRaf: true,
      });
      lenisRef.current = lenis;
      observer = new MutationObserver(syncLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
      syncLock();
    };

    const stop = () => {
      observer?.disconnect();
      observer = null;
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const onChange = () => (query.matches ? stop() : start());
    if (!query.matches) start();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  // A route change lands at the top, without easing, and the hash (if any) is left to the anchor handler.
  useEffect(() => {
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
