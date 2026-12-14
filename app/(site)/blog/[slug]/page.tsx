import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { AuthorPortrait } from "@/components/blog/AuthorPortrait";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { formatNoteDate } from "@/components/blog/format";
import { JsonLd, articleJsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { BlurText } from "@/components/ui/BlurText";
import { articles, getArticle } from "@/data/articles";
import { relatedArticleSlugs } from "@/data/site";
import type { Article } from "@/data/types";
import { siteName } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const url = `/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName,
      url,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      authors: [article.author.name],
      images: [{ url: article.image, alt: article.title }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt, images: [article.image] },
  };
}

/** The curated list first, never the note being read, topped up with the newest others to three. */
function pickRelated(current: Article): Article[] {
  const curated = relatedArticleSlugs
    .map((slug) => getArticle(slug))
    .filter((article): article is Article => article !== undefined && article.slug !== current.slug);
  const fill = articles.filter((article) => article.slug !== current.slug && !curated.includes(article));
  return [...curated, ...fill].slice(0, 3);
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const related = pickRelated(article);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(article),
          breadcrumbJsonLd([
            { name: "Workshop notes", path: "/blog" },
            { name: article.title, path: `/blog/${article.slug}` },
          ]),
        ]}
      />

      <article>
        <header className="frame page-margin pt-[var(--page-top)]">
          <p className="type-body flex flex-wrap gap-x-[5px]">
            <span>Category:</span>
            <span className="text-muted">{article.category}</span>
            <span aria-hidden="true" className="text-muted">
              ·
            </span>
            <span className="text-muted">{article.readTime}</span>
            <span aria-hidden="true" className="text-muted">
              ·
            </span>
            <time dateTime={article.date} className="text-muted">
              {formatNoteDate(article.date)}
            </time>
          </p>
          <BlurText as="h1" text={article.title} className="type-display mt-3" />
          <p className="type-body mt-3 text-muted">{article.excerpt}</p>
          <hr className="rule mt-10" />
        </header>

        <div className="mx-auto max-w-[840px] page-margin pt-5 tablet:pt-10">
          <div className="flex items-center gap-2.5">
            <AuthorPortrait
              src={article.author.avatar}
              name={article.author.name}
              className="size-[100px] rounded-lg"
              initialClassName="text-[44px]"
              sizes="100px"
            />
            <div>
              <p className="text-[20px] leading-[1.4] tracking-[-0.02em] tablet:text-[24px]">{article.author.name}</p>
              <p className="type-copy mt-2.5 text-muted">{article.author.role}</p>
            </div>
          </div>
          <div className="mt-10">
            <ArticleBody blocks={article.body} />
          </div>
        </div>
      </article>

      <div className="mt-20 pb-10 tablet:mt-40 tablet:pb-20">
        <RelatedArticles articles={related} />
      </div>
    </>
  );
}
