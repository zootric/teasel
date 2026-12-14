import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/types";

/** Common Ground on the home page: hairline, title, intro and one button, then three image cards (source structure). */
export function CollectionSection({ pieces }: { pieces: Product[] }) {
  return (
    <section aria-labelledby="collection-heading" className="frame page-margin pt-10">
      <hr className="rule" />
      <BlurText id="collection-heading" text="Common Ground" className="type-section mt-14 text-muted" />
      <div className="mt-5 flex flex-col gap-5 desktop:flex-row desktop:items-start desktop:justify-between">
        <Reveal className="type-body max-w-[367px] text-muted">
          <p>Nine pieces for the table, the soft corner and the door.</p>
          <p>
            Each is cut, joined and oiled only after you order it. Nothing is made on a guess and nothing waits in a
            warehouse.
          </p>
        </Reveal>
        <Reveal offset={15} className="flex self-start">
          <Button href="/shop" fit>
            See all nine pieces
          </Button>
        </Reveal>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-5 tablet:grid-cols-2 desktop:grid-cols-3">
        {pieces.map((product, i) => (
          <Reveal as="li" key={product.slug} className={i === 2 ? "tablet:max-desktop:hidden" : ""}>
            <MediaCard
              href={`/shop/${product.slug}`}
              image={product.image}
              alt={product.alt}
              title={product.name}
              showView
              className="aspect-[453/547]"
              sizes="(min-width: 810px) 33vw, 100vw"
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
