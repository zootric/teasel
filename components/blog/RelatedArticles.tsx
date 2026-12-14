import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import type { Article } from "@/data/types";

/**
 * "Keep reading" under a note. Three cards on desktop, two on tablet (the third is dropped so the grid
 * never ends on a lone card) and a stack on phones. With nothing to show it points back to the index.
 */
export function RelatedArticles({ articles }: { articles: Article[] }) {
  return (
    <section aria-labelledby="related-articles-heading" className="frame page-margin">
      <hr className="rule" />
      <h2 id="related-articles-heading" className="type-section mt-10 text-muted tablet:mt-14">
        Keep reading
      </h2>
      {articles.length === 0 ? (
        <div className="mt-8">
          <p className="type-body text-muted">This is the newest note so far. The rest are one click away.</p>
          <TextLink href="/blog" className="mt-3">
            All workshop notes
          </TextLink>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 tablet:grid-cols-2 desktop:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal as="li" key={article.slug} className={i === 2 ? "tablet:max-desktop:hidden" : ""}>
              <MediaCard
                href={`/blog/${article.slug}`}
                image={article.image}
                alt=""
                title={article.title}
                description={article.excerpt}
                staticLabel
                className="h-[450px]"
                sizes="(min-width: 810px) 33vw, 100vw"
              />
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}
