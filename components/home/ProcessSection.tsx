"use client";

import Image from "next/image";
import { useState } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { pageImages } from "@/data/site";

const steps = [
  {
    title: "Enquire",
    text: "Tell us the piece and the size. We reply within three working days.",
    image: pageImages.about[2],
    alt: "A white oak table in low evening light with one chair pulled out",
  },
  {
    title: "A firm price",
    text: "One price, delivery included, before you commit.",
    image: pageImages.about[1],
    alt: "Boards of oak, ash and walnut stacked on racks above the workbench",
  },
  {
    title: "Making",
    text: "Started only once ordered. A table takes 8 to 10 weeks.",
    image: pageImages.about[0],
    alt: "A maker's hands marking a tenon on an oak board at a long workbench",
  },
  {
    title: "Delivery",
    text: "Oiled, checked and sent from the workshop.",
    image: "/images/lookbook/teasel-01.webp",
    alt: "Tansy Chairs drawn up to a set oak table",
  },
];

/**
 * How an order works: a numbered ledger beside one photograph per step. Hovering or focusing a row lifts it
 * (number in ink, title eased right, a clay hairline drawn under it) and crossfades the photograph to that step.
 */
export function ProcessSection() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="process-heading" className="frame page-margin pt-[var(--section-y)]">
      <hr className="rule" />
      <div className="mt-14 flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between">
        <div>
          <BlurText id="process-heading" text="How an order works" className="type-section" />
          <p className="type-body mt-5 text-muted">Four steps, from a letter to your room.</p>
        </div>
        <Reveal className="flex shrink-0">
          <Button href="/contact">Start an enquiry</Button>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-10 tablet:grid-cols-2 tablet:items-stretch tablet:gap-5 desktop:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <ol className="border-t border-border-strong" onMouseLeave={() => setActive(0)}>
          {steps.map((step, i) => {
            const on = active === i;
            return (
              <Reveal as="li" key={step.title} index={i}>
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  data-on={on || undefined}
                  className="process-row group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 border-b border-border-strong py-7 outline-offset-4 tablet:grid-cols-[4rem_minmax(0,1fr)]"
                >
                  <span
                    aria-hidden="true"
                    className="type-numeral text-muted transition-colors duration-500 ease-quiet group-data-[on]:text-ink"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="transition-transform duration-700 ease-quiet group-data-[on]:translate-x-2">
                    <h3 className="type-subsection">{step.title}</h3>
                    <p className="type-body mt-2 text-muted [text-wrap:balance] transition-colors duration-500 ease-quiet group-data-[on]:text-ink">
                      {step.text}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-quiet group-data-[on]:scale-x-100"
                  />
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal offset={20} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-raised tablet:aspect-auto tablet:min-h-[420px]">
          {steps.map((step, i) => (
            <Image
              key={step.image}
              src={step.image}
              alt={active === i ? step.alt : ""}
              aria-hidden={active === i ? undefined : true}
              fill
              sizes="(min-width: 1200px) 40vw, (min-width: 810px) 50vw, 100vw"
              className={`object-cover transition-[opacity,scale] duration-[900ms] ease-quiet ${
                active === i ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
              }`}
            />
          ))}
          <span className="type-label absolute bottom-4 left-4 rounded bg-surface px-2 py-1 text-foreground">
            {String(active + 1).padStart(2, "0")} {steps[active].title}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
