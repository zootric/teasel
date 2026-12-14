import { CollectionSection } from "@/components/home/CollectionSection";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { RoomsBand } from "@/components/home/RoomsBand";
import { StatementSection } from "@/components/home/StatementSection";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";
import { SplitHero } from "@/components/ui/SplitHero";
import { TextLink } from "@/components/ui/TextLink";
import { getProduct } from "@/data/products";
import { commonGroundSlugs, homeImages } from "@/data/site";
import type { Product } from "@/data/types";

export default function HomePage() {
  const pieces = commonGroundSlugs.map((slug) => getProduct(slug)).filter((p): p is Product => p !== undefined);

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <SplitHero
        image={homeImages.hero.src}
        alt={homeImages.hero.alt}
        title="teasel"
        phoneTop="right"
        left={
          <div className="w-[270px]">
            <p className="type-body text-cream-muted">
              Each piece is joined by hand in a small workshop, made only when you order it, and oiled so it deepens with
              use.
            </p>
            <TextLink href="/shop" className="mt-3">
              See the collection
            </TextLink>
          </div>
        }
        right={
          <p className="type-body w-[285px] text-cream-muted tablet:text-justify">
            Furniture in white oak, ash and walnut. Built for a table, a corner or a doorway you already have, and
            meant to settle into the room, not compete with it.
          </p>
        }
      />
      <CollectionSection pieces={pieces} />
      <StatementSection />
      <MaterialsSection />
      <RoomsBand />
    </>
  );
}
