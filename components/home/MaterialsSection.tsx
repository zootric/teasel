import { BlurText } from "@/components/ui/BlurText";
import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import { materials } from "@/data/site";

/** What it is made from: hairline, title, intro and three image cards with the caption panel on each (source structure). */
export function MaterialsSection() {
  return (
    <section id="materials" aria-labelledby="materials-heading" className="frame page-margin scroll-mt-20 pt-10">
      <hr className="rule" />
      <BlurText id="materials-heading" text="Materials" className="type-section mt-14 text-muted" />
      <p className="type-body mt-5 max-w-[494px] text-muted">
        Walnut, ash and honed limestone, with white oak for the tables and benches. Every wood is oiled, never
        lacquered, so a mark mends in one spot.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-5 tablet:grid-cols-3 tablet:gap-2.5 desktop:gap-5">
        {materials.map((material) => (
          <Reveal as="li" key={material.name}>
            <MediaCard
              image={material.image}
              alt={material.alt}
              title={material.name}
              description={material.lines.join(" ")}
              descriptionClassName="max-w-[180px]"
              staticLabel
              className="aspect-[453/547]"
              sizes="(min-width: 810px) 33vw, 100vw"
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
