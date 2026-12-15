import { Button } from "@/components/ui/Button";
import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import { contactEmail } from "@/data/site";
import type { Product } from "@/data/types";

/** Uniform auto-filling grid (source): four columns at 1440 px, three at 1280 px, two on tablets, one on phones. */
export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  if (products.length === 0) {
    return (
      <div>
        <h2 className="type-section text-muted">The workshop is between pieces</h2>
        <p className="type-body mt-5 text-muted">
          Nothing is listed right now. Write to us and we will tell you what is on the bench.
        </p>
        <div className="mt-6 flex">
          <Button href={`mailto:${contactEmail}`} fit>
            Email the workshop
          </Button>
        </div>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
      {products.map((product, i) => (
        <Reveal as="li" key={product.slug}>
          <MediaCard
            href={`/shop/${product.slug}`}
            image={product.image}
            alt={product.alt}
            title={product.name}
            description={product.type}
            price={product.price}
            className="h-[460px]"
            sizes="(min-width: 1200px) 25vw, (min-width: 810px) 33vw, (min-width: 640px) 50vw, 100vw"
            preload={i < priorityCount}
          />
        </Reveal>
      ))}
    </ul>
  );
}
