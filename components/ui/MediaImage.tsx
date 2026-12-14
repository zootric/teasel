"use client";

import Image from "next/image";
import { useState } from "react";

type MediaImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Decorative backgrounds: if the file fails, show nothing instead of the unavailable note. */
  quiet?: boolean;
  className?: string;
};

/**
 * The photograph inside a mat. It fills its frame, and if the file fails to load it shows a flat sunken
 * block with the words "Photograph unavailable" (COPY.md 2.11) instead of a broken image.
 */
export function MediaImage({ src, alt, sizes, priority, quiet, className = "object-cover" }: MediaImageProps) {
  const [failed, setFailed] = useState(false);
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
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
