"use client";

import { useEffect, useRef } from "react";
import { CheckIcon } from "@/components/icons";
import { TextLink } from "@/components/ui/TextLink";
import type { Product } from "@/data/types";

type EnquirySuccessProps = {
  product: Pick<Product, "name" | "slug">;
  firstName: string;
  email: string;
};

const CARE_PIECES = new Set(["wren-board", "linnet-rail"]);

/** Replaces the form inside the same mat: a check, "Enquiry sent", when to expect a reply, and one next step. */
export function EnquirySuccess({ product, firstName, email }: EnquirySuccessProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const care = CARE_PIECES.has(product.slug);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div role="status">
      <CheckIcon size={24} className="text-success" />
      <h2 ref={heading} tabIndex={-1} className="type-article mt-4 outline-none">
        Enquiry sent
      </h2>
      <p className="type-body mt-3">
        Thank you, {firstName}. We have your note about the {product.name} and will write to {email} with a price, timing
        and options.
      </p>
      <p className="type-body mt-6 text-muted">
        {care ? "While you wait, read how we look after linen, wool and bronze." : "While you wait, read how we make our joints."}
      </p>
      <TextLink href={care ? "/blog/caring-for-linen-wool-and-bronze" : "/blog/joints-you-can-see"}>Read the note</TextLink>
    </div>
  );
}
