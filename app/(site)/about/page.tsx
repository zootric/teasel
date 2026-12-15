import type { Metadata } from "next";
import { BlurText } from "@/components/ui/BlurText";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { pageImages } from "@/data/site";
import { ClosingImage } from "./_components/ClosingImage";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Teasel is a workshop of three in Linton Falls, making solid wood furniture to order in white oak, ash and walnut. Meet the people and see how a piece is made.",
  alternates: { canonical: "/about" },
};

const [workbenchImage, racksImage, eveningImage] = pageImages.about;

const story = [
  {
    heading: "How we work",
    text: "Maren draws each piece and chooses the timber. Dov cuts the joints and fits them. Imogen answers your letters and plans the workshop calendar. Nothing is started until it is ordered, so a table takes eight to ten weeks and a board two or three.",
  },
  {
    heading: "What to expect",
    text: "Nothing is made on a guess, so we hold no stock. Joints are cut in the open, and every finish can be mended in one spot. If a piece ever needs help, write to us.",
  },
];

export default function StudioPage() {
  return (
    <>
      <div className="frame page-margin pt-[var(--page-top)]">
        <BlurText as="h1" text="The studio" className="type-display" />
        <p className="type-body mt-5">A workshop of three in Linton Falls.</p>
        <hr className="rule mt-[30px] bg-border-strong tablet:mt-10" />
      </div>

      <div className="frame page-margin pt-10">
        <div className="relative aspect-[37/35] w-full overflow-hidden bg-raised tablet:aspect-[1400/845]">
          <MediaImage
            src={workbenchImage}
            alt="A maker's hands marking a tenon on an oak board at a long workbench"
            priority
            sizes="100vw"
          />
        </div>

        <div className="mx-auto mt-14 max-w-[980px] tablet:mt-20">
          <p className="font-display text-center text-[26px] font-light leading-[1.3] tracking-[-0.015em] [text-wrap:balance] tablet:text-[34px]">
            Teasel is a workshop of three in Linton Falls, making solid wood furniture to order. We cut every joint
            ourselves. The name comes from a field plant whose dried heads once raised the nap on wool.
          </p>
          <dl className="mx-auto mt-14 max-w-[820px] border-t border-border-strong tablet:mt-20">
            {story.map((block) => (
              <Reveal
                key={block.heading}
                className="grid gap-3 border-b border-border-strong py-7 tablet:grid-cols-[200px_1fr] tablet:gap-10"
              >
                <dt className="type-label text-muted">{block.heading}</dt>
                <dd className="text-[17px] leading-[1.6] [text-wrap:pretty] tablet:text-[18px]">{block.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative mt-14 aspect-[37/35] w-full overflow-hidden bg-raised tablet:aspect-[1400/724] tablet:mt-20">
          <MediaImage
            src={racksImage}
            alt="Boards of oak, ash and walnut stacked on racks above the workbench"
            sizes="100vw"
          />
        </div>
      </div>

      <section
        aria-labelledby="studio-closing-heading"
        data-surface="dark"
        className="relative mt-10 h-svh min-h-[600px] overflow-hidden bg-primary text-cream"
      >
        <ClosingImage src={eveningImage} alt="A white oak table in low evening light with one chair pulled out" />
        <div aria-hidden="true" className="absolute inset-0 bg-veil" />
        <div className="frame page-margin absolute inset-x-0 top-0 pt-20">
          <BlurText
            id="studio-closing-heading"
            text="Made slowly, kept for good."
            className="type-section max-w-[420px] tablet:max-w-none desktop:max-w-[420px]"
          />
          <p className="type-body mt-5">Need a size or a piece we do not list?</p>
          <TextLink href="/contact" className="mt-3">
            Write to us
          </TextLink>
        </div>
      </section>
    </>
  );
}
