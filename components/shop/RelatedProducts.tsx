import { BlurText } from "@/components/ui/BlurText";
import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/types";

/** Neighbouring pieces under the product page (source structure: three cards, the third hidden on tablets). */
export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="frame page-margin">
      <hr className="rule" />
      <BlurText id="related-heading" text="Pieces that sit nearby" className="type-section mt-10 text-muted tablet:mt-14" />
      <ul className="mt-8 grid grid-cols-1 gap-5 tablet:grid-cols-2 desktop:grid-cols-3">
        {products.map((product, i) => (
          <Reveal as="li" key={product.slug} className={i === 2 ? "tablet:max-desktop:hidden" : undefined}>
            <MediaCard
              href={`/shop/${product.slug}`}
              image={product.image}
              alt={product.alt}
              title={product.name}
              showView
              className="h-[450px]"
              sizes="(min-width: 810px) 33vw, 100vw"
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
