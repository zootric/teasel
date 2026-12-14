import type { Metadata } from "next";
import { MediaImage } from "@/components/ui/MediaImage";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "That page is missing",
  robots: { index: false, follow: true },
};

/** Source structure (intro left, large numerals, note right) in Teasel type. Copy: docs/revamp/COPY.md 2.10. */
export default function NotFound() {
  const intro = (
    <div className="w-[258px] shrink-0">
      <p className="type-body text-cream-muted">That page has wandered off.</p>
      <div className="mt-5 flex flex-col items-start gap-3.5">
        <TextLink href="/">Back to the start</TextLink>
        <TextLink href="/shop">See the nine pieces</TextLink>
      </div>
    </div>
  );
  const note = (
    <p className="type-body text-cream-muted tablet:w-[275px]">
      The address may have changed, or the piece may never have been made. Start again from the front door.
    </p>
  );
  const numerals = "font-display font-light tracking-[-0.04em]";

  return (
    <main
      id="main"
      data-surface="dark"
      className="relative h-svh min-h-[560px] overflow-hidden bg-primary text-cream"
    >
      <div className="absolute inset-0">
        <MediaImage src="/images/not-found/teasel-404.webp" alt="" sizes="100vw" priority quiet />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-veil" />
      <div className="frame absolute inset-0 hidden items-center px-5 pt-10 desktop:flex">
        {intro}
        <p aria-hidden="true" className={`ml-5 text-[290px] leading-[1.2] ${numerals}`}>
          404
        </p>
        <div className="ml-auto">{note}</div>
      </div>
      <div className="frame absolute inset-0 flex flex-col justify-end gap-5 px-2.5 pb-10 tablet:px-5 desktop:hidden">
        {intro}
        {note}
        <p aria-hidden="true" className={`text-[186px] leading-[1.2] tablet:text-[232px] ${numerals}`}>
          404
        </p>
      </div>
      <h1 className="sr-only">404. That page has wandered off.</h1>
    </main>
  );
}
