"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

export type LightboxItem = { src: string; alt: string };

type LightboxProps = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const FOCUSABLE = "button, [href], [tabindex]:not([tabindex='-1'])";

/**
 * Full screen photograph viewer in the source's frame: a tall 626:860 photograph centred on a dim backdrop, a Close word top right, a 300 ms fade. Escape and a
 * click on the backdrop close it, the arrow keys and the step buttons move through the set, scrolling is
 * locked, focus is trapped inside and returns to where it came from. The dialog is named by the photograph's alt text; a small counter top left and side step buttons are the
 * accessibility additions. Reduced motion opens it without the fade.
 */
export function Lightbox({ items, index, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = index !== null && items[index] !== undefined;

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowRight") onChange(((index ?? 0) + 1) % items.length);
      if (event.key === "ArrowLeft") onChange(((index ?? 0) - 1 + items.length) % items.length);
      if (event.key === "Tab") {
        const nodes = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
        if (nodes.length === 0) return event.preventDefault();
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previousFocus?.focus();
    };
  }, [open, index, items.length, onChange]);

  if (!open) return null;
  const item = items[index];
  const step = (by: number) => onChange((index + by + items.length) % items.length);
  const control =
    "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center text-cream opacity-80 transition-opacity duration-(--duration-fast) hover:opacity-100";

  return (
    <div
      ref={dialogRef}
      data-surface="dark"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      tabIndex={-1}
      onClick={() => onChange(null)}
      className="anim-lightbox fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/80 p-5 outline-none"
    >
      <div className="relative aspect-[626/860] h-full max-h-[calc(100vh-40px)] max-w-full">
        <Image src={item.src} alt="" fill sizes="(min-width: 810px) 700px, 100vw" className="object-cover" priority />
      </div>
      <p aria-live="polite" className="type-small absolute left-5 top-5 text-cream-muted">
        {index + 1} of {items.length}
      </p>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onChange(null);
        }}
        className="type-nav absolute right-5 top-5 inline-flex min-h-11 -translate-y-3 translate-x-3 cursor-pointer items-center px-3 text-cream opacity-80 hover:opacity-100"
      >
        Close
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photograph"
            className={`${control} left-2`}
          >
            <ChevronLeftIcon size={24} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photograph"
            className={`${control} right-2`}
          >
            <ChevronRightIcon size={24} />
          </button>
        </>
      )}
    </div>
  );
}
