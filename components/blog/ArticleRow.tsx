import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Article } from "@/data/types";
import { formatNoteDate } from "./format";

/**
 * Notes index entry. Phones stack the photograph above the copy, tablets pair entries two-up, and
 * desktop spreads title, photograph and excerpt across a row. The whole row is one link.
 */
export function ArticleRow({ article, priority }: { article: Article; priority?: boolean }) {
  return (
    <article className="py-10 tablet:py-2 desktop:py-10">
      <Link
        href={`/blog/${article.slug}`}
        className="note-row group grid grid-cols-1 gap-5 desktop:grid-cols-[1fr_1fr_340px]"
      >
        <div className="order-2 -mt-2.5 flex flex-col desktop:order-1 desktop:mt-0 desktop:justify-between">
          <h2 className="type-lead text-foreground">{article.title}</h2>
          <span className="text-link mt-5 hidden self-start desktop:inline-flex">
            <span className="text-link-label">Read the note</span>
          </span>
        </div>
        <div className="relative order-1 aspect-[510/340] overflow-hidden rounded-lg bg-raised desktop:order-2 [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-quiet group-hover:[&_img]:scale-[1.02]">
          <MediaImage
            src={article.image}
            alt=""
            priority={priority}
            sizes="(min-width: 1200px) 36vw, (min-width: 810px) 50vw, 100vw"
          />
        </div>
        <div className="relative order-3 -mt-2.5 flex flex-col desktop:mt-0">
          <p className="type-body max-w-[500px] text-muted desktop:max-w-none">{article.excerpt}</p>
          <p className="mt-5 flex flex-col gap-1 desktop:absolute desktop:left-0 desktop:top-[239px] desktop:mt-0">
            <span className="flex items-baseline gap-[5px]">
              <span className="type-nav text-foreground">Category:</span>
              <span className="type-body text-muted">{article.category}</span>
            </span>
            <span className="type-small text-muted">
              {article.readTime} <span aria-hidden="true">·</span>{" "}
              <time dateTime={article.date}>{formatNoteDate(article.date)}</time>
            </span>
          </p>
          <span className="text-link mt-10 self-start desktop:hidden">
            <span className="text-link-label">Read the note</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
