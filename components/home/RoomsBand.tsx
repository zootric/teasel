import Image from "next/image";
import { BlurText } from "@/components/ui/BlurText";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { homeImages } from "@/data/site";

/** Full bleed photograph of the pieces in their rooms, with the title, lines and link top left (source structure). */
export function RoomsBand() {
  return (
    <section
      data-surface="dark"
      aria-labelledby="rooms-heading"
      className="relative mt-10 h-svh min-h-[600px] overflow-hidden bg-primary text-cream"
    >
      <Image src={homeImages.rooms.src} alt={homeImages.rooms.alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-primary opacity-50" />
      <div className="frame page-margin absolute inset-x-0 top-0 pt-20">
        <BlurText id="rooms-heading" text="Pieces in their rooms" className="type-section" />
        <Reveal className="type-body mt-5">
          <p>One piece to a room.</p>
          <p>Left as it would sit on an ordinary Tuesday.</p>
          <p>The table, the corner, the door.</p>
        </Reveal>
        <Reveal offset={5} className="mt-5 flex">
          <TextLink href="/lookbook">Walk through the rooms</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
