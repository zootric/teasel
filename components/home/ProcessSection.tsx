import { BlurText } from "@/components/ui/BlurText";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { pageImages } from "@/data/site";

const steps = [
  {
    title: "Enquire",
    text: "Write to us about a piece or a custom size. One of us replies in about three working days.",
  },
  {
    title: "A firm price",
    text: "We write back with the price, the timing and any options. Delivery is quoted to your address, so you see the whole price before you decide.",
  },
  {
    title: "Making",
    text: "Nothing is started until it is ordered. A table takes 8 to 10 weeks, a chair 6 to 8, and a board 2 to 3.",
  },
  {
    title: "Delivery",
    text: "Each piece leaves the workshop oiled and ready for the room it was made for.",
  },
];

/** How an order works: a numbered ledger beside a photograph of the timber racks. All facts come from the product and studio data. */
export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="frame page-margin pt-[var(--section-y)]">
      <hr className="rule" />
      <div className="mt-14">
        <BlurText id="process-heading" text="How an order works" className="type-section" />
        <p className="type-body mt-5 max-w-[494px] text-muted">
          Four steps from the first letter to the piece in your room.
        </p>
      </div>
      <div className="mt-10 grid gap-10 tablet:grid-cols-2 tablet:items-start tablet:gap-5 desktop:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desktop:gap-x-5">
        <ol className="border-t border-border-strong">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} index={i} className="border-b border-border-strong py-6">
              <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 tablet:grid-cols-[4rem_minmax(0,1fr)]">
                <span className="type-numeral text-muted" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-subsection">{step.title}</h3>
                  <p className="type-body mt-3 max-w-[460px] text-muted">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal offset={20} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-raised desktop:aspect-[5/6] tablet:sticky tablet:top-24">
          <MediaImage
            src={pageImages.about[1]}
            alt="Boards of oak, ash and walnut stacked on racks above the workbench"
            sizes="(min-width: 1200px) 40vw, (min-width: 810px) 50vw, 100vw"
          />
        </Reveal>
      </div>
      <Reveal className="mt-8 flex">
        <TextLink href="/contact">Start an enquiry</TextLink>
      </Reveal>
    </section>
  );
}
