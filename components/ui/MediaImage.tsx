"use client";

import Image from "next/image";
import { useState } from "react";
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
};

/**
 * The photograph inside a mat. It fills its frame, and if the file fails to load it shows a flat sunken
 * block with the words "Photograph unavailable" (COPY.md 2.11) instead of a broken image.
 */
export function MediaImage({ src, alt, sizes, priority, preload, quiet, className = "object-cover" }: MediaImageProps) {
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
      fill
      sizes={sizes}
      preload={preload}
      loading={priority && !preload ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
