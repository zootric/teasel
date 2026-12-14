"use client";

import Image from "next/image";
import { hasImage } from "@/lib/images";
import { useState } from "react";

/**
 * Full-bleed photograph for the closing band. If the file is not there, it renders nothing, so the walnut
 * band underneath carries the text and the contrast stays correct.
 */
export function ClosingImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(() => !hasImage(src));
  if (failed) return null;
  return <Image src={src} alt={alt} fill sizes="100vw" onError={() => setFailed(true)} className="object-cover" />;
}
