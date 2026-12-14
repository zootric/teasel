"use client";

import { useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { MediaCard } from "@/components/ui/MediaCard";
import type { Product } from "@/data/types";

/**
 * Continuously drifting full bleed strip of the piece's other photographs (source structure). Each frame
 * opens the lightbox. The strip pauses on hover, on focus within, and with the visible Pause control. The looped
 * copy is inert and hidden from assistive technology. Under reduced motion it is a still, scrollable strip.
 */
export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  if (product.gallery.length === 0) return null;

  const total = product.gallery.length;
  const items: LightboxItem[] = product.gallery.map((src, i) => ({
    src,
    alt: `${product.name}, photograph ${i + 1} of ${total}`,
  }));
  const loop = [...items, ...items];

  return (
    <section aria-label={`${product.name}, more photographs`}>
      <div className="frame page-margin flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="text-link type-nav -mr-2 cursor-pointer px-2"
        >
          <span className="text-link-label">{paused ? "Play photographs" : "Pause photographs"}</span>
        </button>
      </div>

      <div className="strip mt-2" data-paused={paused}>
        <ul className="strip-track">
          {loop.map((item, i) => {
            const copy = i >= total;
            return (
              <li
                key={i}
                className={`strip-item ${copy ? "strip-copy" : ""}`}
                aria-hidden={copy || undefined}
                inert={copy || undefined}
              >
                <MediaCard
                  image={item.src}
                  alt={item.alt}
                  title={product.name}
                  showView
                  onClick={() => setActive(i % total)}
                  className="h-[450px]"
                  sizes="373px"
                />
              </li>
            );
          })}
        </ul>
      </div>
      <Lightbox items={items} index={active} onChange={setActive} />
    </section>
  );
}
