import Image from "next/image";
import Link from "next/link";
import { BlurText } from "@/components/ui/BlurText";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { lookbook } from "@/data/lookbook";
import { homeImages } from "@/data/site";

/** Four frames from the lookbook, one for each room, in the order they are shown. */
const framePicks = [0, 3, 6, 8];

/** Full bleed photograph with the title top left (source structure), and a row of lookbook frames along a flat walnut base. */
export function RoomsBand() {
  const frames = framePicks.map((i) => lookbook[i]);

  return (
    <section
      data-surface="dark"
      aria-labelledby="rooms-heading"
      className="relative mt-10 flex min-h-svh flex-col justify-between overflow-hidden bg-primary text-cream"
    >
      <Image src={homeImages.rooms.src} alt={homeImages.rooms.alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-primary opacity-50" />
      <div className="frame page-margin relative w-full pb-16 pt-20">
        <BlurText id="rooms-heading" text="Pieces in their rooms" className="type-section" />
        <Reveal className="type-body mt-5">
          <p>One piece, in the room it was made for.</p>
        </Reveal>
        <Reveal offset={5} className="mt-8 flex">
          <Button href="/lookbook" variant="secondary-dark">
            See the lookbook
          </Button>
        </Reveal>
      </div>
      <div className="relative border-t border-cream/25 bg-primary/90">
        <div className="frame page-margin pb-8 pt-6 tablet:pb-10">
          <div className="flex flex-col gap-1 tablet:flex-row tablet:items-baseline tablet:justify-between tablet:gap-4">
            <p className="type-label text-cream-muted">From the lookbook</p>
            <p className="type-small text-cream-muted">Four rooms</p>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 desktop:grid-cols-4 desktop:gap-x-5">
            {frames.map((frame, i) => (
              <Reveal as="li" key={frame.image} index={i}>
                <Link href="/lookbook" className="group block min-h-11">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded bg-raised">
                    <Image
                      src={frame.image}
                      alt=""
                      fill
                      sizes="(min-width: 1200px) 22vw, (min-width: 810px) 45vw, 45vw"
                      className="object-cover transition-[scale,opacity] duration-700 ease-quiet group-hover:scale-[1.04] opacity-90 group-hover:opacity-100"
                    />
                  </span>
                  <span className="type-small mt-3 block text-cream-muted transition-colors duration-500 ease-quiet group-hover:text-cream">{frame.title}</span>
                  <span className="type-small block text-cream-muted">{frame.category}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
