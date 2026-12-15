import Link from "next/link";
import { formatNoteDate } from "@/components/blog/format";
import { BlurText } from "@/components/ui/BlurText";
import { MediaImage } from "@/components/ui/MediaImage";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { articles } from "@/data/articles";

/** The three latest notes on a raised oatmeal ground, so the page changes surface between the process and the visit. */
export function NotesSection() {
  const latest = articles.slice(0, 3);

  return (
    <section aria-labelledby="notes-heading" className="mt-[var(--section-y)] bg-raised py-[var(--section-y)]">
      <div className="frame page-margin">
        <div className="flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between">
          <div>
            <BlurText id="notes-heading" text="Notes from the workshop" className="type-section" />
            <p className="type-body mt-5 max-w-[494px] text-muted">
              Short pieces on how we make, how to look after oiled wood and how a room comes together.
            </p>
          </div>
          <TextLink href="/blog" className="shrink-0">
            Read all notes
          </TextLink>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-10 tablet:grid-cols-3 tablet:gap-5">
          {latest.map((article, i) => (
            <Reveal as="li" key={article.slug} index={i}>
              <article>
                <Link href={`/blog/${article.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-sunken [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-quiet group-hover:[&_img]:scale-[1.02]">
                    <MediaImage
                      src={article.image}
                      alt=""
                      sizes="(min-width: 810px) 33vw, 100vw"
                    />
                  </span>
                  <span className="type-small mt-4 block text-muted">
                    <time dateTime={article.date}>{formatNoteDate(article.date)}</time>
                    <span aria-hidden="true"> · </span>
                    {article.readTime}
                  </span>
                  <h3 className="type-subsection mt-2 group-hover:underline group-hover:decoration-border-strong group-hover:underline-offset-4">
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
