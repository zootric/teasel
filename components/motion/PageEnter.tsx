"use client";

import { useLayoutEffect, useRef } from "react";

/** True once any page has mounted, so only later (client side) navigations animate. */
let hasMounted = false;

/**
 * Wraps the page content (header and footer sit outside it). The first load is never animated, which
 * keeps LCP content visible from the first paint; every route change after that fades and rises 8 px over
 * 500 ms (CSS .page-enter). The attribute is set before paint, so there is no flash of the finished page.
 */
export function PageEnter({ children }: Readonly<{ children: React.ReactNode }>) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (hasMounted) ref.current?.setAttribute("data-enter", "");
    hasMounted = true;
  }, []);

  return <div ref={ref}>{children}</div>;
}
