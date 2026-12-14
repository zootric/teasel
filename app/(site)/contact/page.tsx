import type { Metadata } from "next";
import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { SplitHero } from "@/components/ui/SplitHero";
import { TextLink } from "@/components/ui/TextLink";
import { contactEmail, pageImages, studio } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Teasel about a piece, a custom size or a visit to the workshop in Linton Falls. Every message is read by one of the three of us, and answered by hand.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SplitHero
        image={pageImages.contact}
        alt="An open workshop door with low evening light falling across a bench"
        title="Say hello"
        phoneTop="left"
        align="start"
        overlay={0.7}
        left={
          <div className="w-[258px]">
            <p className="type-body text-cream-muted">
              Teasel is a small workshop in Linton Falls. Write about a piece, a custom size, or a room that needs one.
            </p>
            <TextLink href={`mailto:${contactEmail}`} className="mt-5 text-cream">
              {contactEmail}
            </TextLink>
          </div>
        }
        right={
          <p className="type-body w-[275px] text-cream-muted tablet:text-justify">
            Every message is read and answered by one of us, in a few days.
          </p>
        }
      />

      <section aria-labelledby="visit-heading" className="frame page-margin grid-12 py-[var(--section-y)]">
        <BlurText
          id="visit-heading"
          as="h2"
          text="Visit the workshop"
          className="type-section col-span-12 desktop:col-span-5"
        />
        <dl className="col-span-12 mt-10 border-t border-border desktop:col-span-6 desktop:col-start-7 desktop:mt-0">
          <div className="grid gap-1 border-b border-border py-5 tablet:grid-cols-[10rem_minmax(0,1fr)] tablet:gap-6">
            <dt className="type-label text-muted">Address</dt>
            <dd className="type-body">{studio.address}</dd>
          </div>
          <div className="grid gap-1 border-b border-border py-5 tablet:grid-cols-[10rem_minmax(0,1fr)] tablet:gap-6">
            <dt className="type-label text-muted">Visits</dt>
            <dd className="type-body">{studio.hours}</dd>
          </div>
          <div className="grid gap-1 border-b border-border py-5 tablet:grid-cols-[10rem_minmax(0,1fr)] tablet:gap-6">
            <dt className="type-label text-muted">Email</dt>
            <dd className="type-body">
              <TextLink href={`mailto:${contactEmail}`} inline>
                {contactEmail}
              </TextLink>
            </dd>
          </div>
        </dl>
        <div className="col-span-12 mt-8 desktop:col-span-6 desktop:col-start-7">
          <Button href={`mailto:${contactEmail}`}>Write to us</Button>
        </div>
      </section>
    </>
  );
}
