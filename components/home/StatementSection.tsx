import Image from "next/image";
import { ScrollRevealText } from "@/components/home/ScrollRevealText";
import { homeImages } from "@/data/site";

const statement =
  "A table should outlast the arguments held at it. So we choose timber that grew slowly, cut joints you can see, and finish every piece by hand.";

/** Full height split: the word-fill statement on the left, the photograph flush to the right edge (source structure). */
export function StatementSection() {
  return (
    <section
      aria-label="Studio statement"
      className="frame mt-10 flex flex-col gap-[34px] tablet:flex-row tablet:items-center tablet:gap-0"
    >
      <div className="page-margin pt-10 tablet:flex-1 tablet:pl-(--margin) tablet:pr-0 tablet:pt-0">
        <ScrollRevealText text={statement} className="type-statement" />
      </div>
      <div className="relative aspect-[3/4] w-full shrink-0 tablet:w-[calc(50%-15px)]">
        <Image
          src={homeImages.statement.src}
          alt={homeImages.statement.alt}
          fill
          sizes="(min-width: 810px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
