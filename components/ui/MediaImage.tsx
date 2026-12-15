"use client";

import Image from "next/image";
import { useState } from "react";
import { useImageReveal } from "@/components/motion/useImageReveal";
import { hasImage } from "@/lib/images";

type MediaImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Adds a preload link in the head. Use for the single most likely LCP image on a page. */
  preload?: boolean;
  /** Decorative backgrounds: if the file fails, show nothing instead of the unavailable note. */
  quiet?: boolean;
  className?: string;
  /** Turn off the below-the-fold reveal (scale 1.04 to 1 with a fade, 1.2 s). On by default; never applies to priority or preload images. */
  reveal?: boolean;
};

/**
 * The photograph inside a mat. It fills its frame, and if the file fails to load it shows a flat sunken
 * block with the words "Photograph unavailable" (COPY.md 2.11) instead of a broken image.
 */
export function MediaImage({ src, alt, sizes, priority, preload, quiet, className = "object-cover", reveal = true }: MediaImageProps) {
  const { ref, shown } = useImageReveal(reveal && !priority && !preload);
  const [failed, setFailed] = useState(() => !hasImage(src));
  if (failed && quiet) return null;
  if (failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-sunken p-4 text-center">
        <p className="type-small text-ink-muted-strong">Photograph unavailable</p>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      ref={ref}
      fill
      sizes={sizes}
      preload={preload}
      loading={priority && !preload ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
      data-shown={shown}
      className={`media-img ${className}`}
    />
  );
}
