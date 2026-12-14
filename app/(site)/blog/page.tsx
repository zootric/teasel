import type { Metadata } from "next";
import { ArticleRow } from "@/components/blog/ArticleRow";
import { PageHeading } from "@/components/ui/PageHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Workshop notes",
  description:
    "Notes from the Teasel workshop on making, materials, care and living with solid wood furniture. Read how a joint is cut, a table oiled and a hall set.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeading
        title="Workshop notes"
        intro="On making, materials, care and living with the pieces. Written at the bench and the kitchen table."
      />
      <div className="frame page-margin pb-20">
        {articles.length === 0 ? (
          <div className="py-10">
            <h2 className="type-lead text-foreground">No notes yet</h2>
            <p className="type-body mt-3 max-w-[50ch] text-muted">
              The first one is still being written. Come back soon, or join the letter in the footer.
            </p>
            <TextLink href="/shop" className="mt-3">
              See the pieces
            </TextLink>
          </div>
        ) : (
          /* Rules separate rows: one entry per row on phones and desktop, two on tablets. */
          <ul className="grid grid-cols-1 border-b border-border tablet:grid-cols-2 tablet:items-center tablet:gap-x-5 desktop:grid-cols-1">
            {articles.map((article, i) => (
              <li
                key={article.slug}
                className={`relative ${i > 0 ? "-mt-px border-t border-border" : ""} ${
                  i === 1 ? "tablet:border-t-0 desktop:border-t" : ""
                } tablet:odd:before:absolute tablet:odd:before:-right-5 tablet:odd:before:top-[-1px] tablet:odd:before:h-px tablet:odd:before:w-5 tablet:odd:before:bg-border desktop:odd:before:hidden ${
                  i === 0 ? "tablet:before:hidden" : ""
                }`}
              >
                <Reveal>
                  <ArticleRow article={article} priority={i === 0} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
