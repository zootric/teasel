import Image from "next/image";
import { hasImage } from "@/lib/images";
import { Wordmark } from "@/components/layout/Wordmark";
import { BlurText } from "./BlurText";

type SplitHeroProps = {
  image: string;
  alt: string;
  title: string;
  left: React.ReactNode;
  right: React.ReactNode;
  /** Which copy block sits at the top of the screen on phones. */
  phoneTop: "left" | "right";
  /** Vertical alignment of the two copy blocks on wider screens. */
  align?: "center" | "start";
  /** Opacity of the flat walnut veil laid over the photograph so lamplight text holds contrast. */
  overlay?: number;
};

/**
 * Full viewport photograph with copy at either edge and a large display title at the bottom left.
 * The veil is a flat walnut layer, never a gradient or blur. Used by the home and contact pages.
 */
export function SplitHero({ image, alt, title, left, right, phoneTop, align = "center", overlay = 0.5 }: SplitHeroProps) {
  const top = phoneTop === "left" ? left : right;
  const bottom = phoneTop === "left" ? right : left;
  const titleIsBrand = title.trim().toLowerCase() === "teasel";
  const titleSpacing = `tablet:mt-[190px] ${phoneTop === "left" ? "mt-5" : "mt-[34px]"}`;

  return (
    <section data-surface="dark" className="relative h-svh min-h-[640px] overflow-hidden bg-primary text-cream">
      {hasImage(image) && <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />}
      <div aria-hidden="true" className="absolute inset-0 bg-primary" style={{ opacity: overlay }} />
      <div className="frame absolute inset-0 flex flex-col justify-between px-2.5 pb-10 pt-20 tablet:justify-end tablet:px-5">
        <div className={`hero-copy tablet:hidden ${phoneTop === "left" ? "mt-[max(0px,calc(100svh-797px))]" : ""}`}>{top}</div>
        <div>
          <div className="hero-copy tablet:hidden">{bottom}</div>
          <div className={`hidden justify-between tablet:flex ${align === "center" ? "items-center" : "items-start"}`}>
            <div className="hero-copy">{left}</div>
            <div className="hero-copy">{right}</div>
          </div>
          {titleIsBrand ? (
            <h1 className={titleSpacing}>
              <span className="sr-only">Teasel</span>
              <Wordmark label="" className="hero-wordmark" />
            </h1>
          ) : (
            <BlurText as="h1" text={title} className={`type-display ${titleSpacing}`} />
          )}
        </div>
      </div>
    </section>
  );
}
