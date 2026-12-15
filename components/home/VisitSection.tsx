import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { contactEmail, pageImages, studio } from "@/data/site";

const rows = [
  { term: "Address", value: studio.address },
  { term: "Visits", value: studio.hours },
];

/** The workshop: one photograph and the address ledger (the contact page's dl pattern), with two buttons. */
export function VisitSection() {
  return (
    <section aria-labelledby="visit-home-heading" className="frame page-margin py-[var(--section-y)]">
      <div className="grid gap-10 tablet:grid-cols-2 tablet:items-center tablet:gap-5 desktop:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <Reveal offset={20} className="media-zoom group relative aspect-[4/3] overflow-hidden rounded-lg bg-raised">
          <MediaImage
            src={pageImages.contact}
            alt="An open workshop door with low evening light falling across a bench"
            sizes="(min-width: 1200px) 55vw, (min-width: 810px) 50vw, 100vw"
          />
        </Reveal>
        <div className="tablet:pl-5 desktop:pl-10">
          <BlurText id="visit-home-heading" text="Visit the workshop" className="type-section" />
          <p className="type-body mt-5 text-muted">By appointment, in Linton Falls.</p>
          <dl className="mt-8 border-t border-border">
            {rows.map((row) => (
              <div
                key={row.term}
                className="grid gap-1 border-b border-border py-5 transition-colors duration-500 ease-quiet hover:bg-raised/60 desktop:grid-cols-[7rem_minmax(0,1fr)] desktop:gap-6 desktop:px-2"
              >
                <dt className="type-label text-muted">{row.term}</dt>
                <dd className="type-body [text-wrap:balance]">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${contactEmail}`}>Arrange a visit</Button>
            <Button href="/about" variant="secondary">
              Meet the studio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
