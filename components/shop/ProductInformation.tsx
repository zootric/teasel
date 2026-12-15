import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/data/types";

function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="type-label text-foreground">{children}</h2>;
}

function LeadTime({ text, highlight }: { text: string; highlight: string }) {
  const [before, ...rest] = text.split(highlight);
  if (!rest.length) return <>{text}</>;
  return (
    <>
      {before}
      <strong className="font-semibold text-foreground">{highlight}</strong>
      {rest.join(highlight)}
    </>
  );
}

/** Collection line with the price at the right, then the big piece name (source layout). */
export function ProductTitle({ product }: { product: Product }) {
  return (
    <div>
      <p className="type-copy text-muted">{product.collection}</p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="font-display text-[36px] font-light leading-[1.2] tracking-[-0.02em] text-foreground tablet:text-[45px] desktop:text-[56px]">
          {product.name}
        </h1>
        <p className="font-display text-[26px] font-light tabular-nums text-foreground desktop:text-[32px]">{product.price}</p>
      </div>
      <p className="type-small mt-2 text-muted">
        {product.priceNote ? `${product.priceNote} ` : ""}Made to order. Price includes the finish named below.
      </p>
    </div>
  );
}

/** The button under the title: it scrolls to the enquiry section. */
export function EnquireButton() {
  return (
    <Button href="#enquire" fit>
      Enquire about this piece
    </Button>
  );
}

/** Description, dimensions, materials, lead time and care, as a two column grid on wide screens (source layout). */
export function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="product-details grid grid-cols-1 gap-x-8 gap-y-10 tablet:grid-cols-2">
      <section className="flex flex-col gap-5">
        <SectionHeading>Description</SectionHeading>
        {product.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="flex flex-col gap-5">
        <SectionHeading>Dimensions</SectionHeading>
        <ul className="list-disc pl-[18px]">
          {product.dimensions.map((dimension) => (
            <li key={dimension.label}>
              <strong className="font-semibold text-foreground">{dimension.label}:</strong> {dimension.value}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <SectionHeading>Materials</SectionHeading>
        <ul className="list-disc pl-[18px]">
          {product.materials.map((material) => (
            <li key={material}>{material}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <SectionHeading>Lead time</SectionHeading>
        <p>
          <LeadTime text={product.leadTime} highlight={product.leadTimeHighlight} />
        </p>
        <SectionHeading>Care</SectionHeading>
        <p>{product.care}</p>
      </section>
    </div>
  );
}
