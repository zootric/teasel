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
    "Teasel is a small workshop in Linton Falls that makes solid wood furniture to order. Meet the studio, the three of us and how we work, one piece at a time.",
  alternates: { canonical: "/about" },
};

const [workbenchImage, racksImage, eveningImage] = pageImages.about;

const story = [
  {
    heading: "Where the name comes from",
    text: "The teasel is a tall, spiky plant that grows where a field meets a hedge. For centuries cloth makers dried its seed heads and drew them across wool to lift a soft nap. We liked the idea of a workshop that raises something gentle out of something rough.",
  },
  {
    heading: "How we work",
    text: "There are three of us and one bench. Maren draws every piece and chooses the timber. Dov cuts the joints and does the fitting. Imogen answers your letters, plans the workshop calendar and keeps the oil cloths in order. A piece is never started until it is ordered, which is why a table takes eight to ten weeks and a board takes two or three.",
  },
  {
    heading: "What we will not do",
    text: "We do not stock pieces on a guess. We do not hide a joint under a bracket. We do not put a finish on wood that cannot be mended in one spot, and we do not say a piece will last forever. We say it is built to be kept, and that if it ever needs help, you can write to us.",
  },
];

export default function StudioPage() {
  return (
    <>
      <div className="frame page-margin pt-[var(--page-top)]">
        <BlurText as="h1" text="The studio" className="type-display" />
        <p className="type-body mt-5">Teasel is a small workshop that makes furniture slowly and on purpose.</p>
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

        <div className="mx-auto mt-10 max-w-[1400px] text-center text-[20px] leading-[1.4] tracking-[-0.02em] tablet:text-[24px]">
          <p>
            Teasel began at one bench with one belief: a table should be made for the people who will use it. We
            choose timber plank by plank, cut every joint ourselves and finish each piece in oil. The name is a field
            plant whose dried heads once lifted the nap on wool: something soft, raised from something rough.
          </p>
          <p className="mt-5">We cut it, we fit it, we oil it.</p>
          {story.map((block) => (
            <Reveal key={block.heading} className="mx-auto mt-10 max-w-[760px]">
              <h2 className="type-nav text-muted">{block.heading}</h2>
              <p className="mt-3 text-[18px] leading-[1.4] tracking-[-0.01em] tablet:text-[20px]">{block.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="relative mt-5 aspect-[37/35] w-full overflow-hidden bg-raised tablet:aspect-[1400/724]">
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
          <p className="type-body mt-5">Write to us about a piece, a room or a size we do not list.</p>
          <TextLink href="/contact" className="mt-3">
            Write to us
          </TextLink>
        </div>
      </section>
    </>
  );
}
