import { CollectionSection } from "@/components/home/CollectionSection";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { NotesSection } from "@/components/home/NotesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { RoomsBand } from "@/components/home/RoomsBand";
import { StatementSection } from "@/components/home/StatementSection";
import { VisitSection } from "@/components/home/VisitSection";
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
              Solid wood furniture, made to order in a small workshop in Linton Falls.
            </p>
            <TextLink href="/shop" className="mt-3">
              See the collection
            </TextLink>
          </div>
        }
        right={
          <p className="type-body w-[285px] text-cream-muted tablet:text-justify">
            Nine pieces in white oak, ash and walnut, finished in hardwax oil. The dining table takes 8 to 10 weeks.
          </p>
        }
      />
      <CollectionSection pieces={pieces} />
      <StatementSection />
      <MaterialsSection />
      <RoomsBand />
      <ProcessSection />
      <NotesSection />
      <VisitSection />
    </>
  );
}
