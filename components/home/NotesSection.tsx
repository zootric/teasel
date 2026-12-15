import Link from "next/link";
import { formatNoteDate } from "@/components/blog/format";
import { BlurText } from "@/components/ui/BlurText";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/data/articles";

/**
 * The three latest notes on a raised oatmeal ground. On hover the photograph eases in a touch and a small
 * lamplight label rises from the bottom edge, the same gesture as the shop cards; the title deepens to ink.
 */
export function NotesSection() {
  const latest = articles.slice(0, 3);

  return (
    <section aria-labelledby="notes-heading" className="mt-[var(--section-y)] bg-raised py-[var(--section-y)]">
      <div className="frame page-margin">
        <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between">
          <div>
            <BlurText id="notes-heading" text="Notes from the workshop" className="type-section" />
            <p className="type-body mt-5 text-muted">On making, materials and care.</p>
          </div>
          <Reveal className="flex shrink-0">
            <Button href="/blog" variant="secondary">
              All notes
            </Button>
          </Reveal>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-10 tablet:grid-cols-3 tablet:gap-5">
          {latest.map((article, i) => (
            <Reveal as="li" key={article.slug} index={i}>
              <article>
                <Link href={`/blog/${article.slug}`} className="group block">
                  <span className="media-zoom relative block aspect-[4/5] overflow-hidden rounded-lg bg-sunken">
                    <MediaImage src={article.image} alt="" sizes="(min-width: 810px) 33vw, 100vw" />
                    <span
                      aria-hidden="true"
                      className="type-label absolute bottom-4 left-4 rounded bg-surface px-2 py-1 text-foreground transition-[opacity,translate] duration-500 ease-quiet hover-reveal:translate-y-3 hover-reveal:opacity-0 hover-reveal:group-hover:translate-y-0 hover-reveal:group-hover:opacity-100 hover-reveal:group-focus-visible:translate-y-0 hover-reveal:group-focus-visible:opacity-100"
                    >
                      Read the note
                    </span>
                  </span>
                  <span className="type-small mt-4 block text-muted">
                    <time dateTime={article.date}>{formatNoteDate(article.date)}</time>
                    <span aria-hidden="true"> · </span>
                    {article.readTime}
                  </span>
                  <h3 className="type-subsection mt-2 text-ink/80 transition-colors duration-500 ease-quiet [text-wrap:balance] group-hover:text-ink">
                    {article.title}
                  </h3>
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
