"use client";

import Image from "next/image";
import { hasImage } from "@/lib/images";
import { useState } from "react";

type AuthorPortraitProps = {
  src: string;
  name: string;
  /** Size classes for the square, for example "size-24 tablet:size-[120px]". */
  className?: string;
  /** Type size of the monogram shown when the portrait is missing. */
  initialClassName?: string;
  sizes?: string;
};

/**
 * A square portrait. If the file is not there yet, a monogram tile (the first initial in Fraunces on the
 * sunken tone, DESIGN.md 9.8) shows instead, so an author never has a broken image. The photograph is
 * decorative: the name is always written beside it.
 */
export function AuthorPortrait({
  src,
  name,
  className = "size-24",
  initialClassName = "text-[48px]",
  sizes = "120px",
}: AuthorPortraitProps) {
  const [failed, setFailed] = useState(() => !hasImage(src));
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-[1px] bg-sunken ${className}`}>
      {failed ? (
        <span
          aria-hidden="true"
          className={`type-logo absolute inset-0 grid place-items-center normal-case tracking-normal ${initialClassName}`}
        >
          {name.charAt(0)}
        </span>
      ) : (
        <Image src={src} alt="" fill sizes={sizes} onError={() => setFailed(true)} className="object-cover" />
      )}
    </div>
  );
}
