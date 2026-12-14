import { MediaImage } from "@/components/ui/MediaImage";
import type { ArticleBlock, InlineText } from "@/data/types";

function Inline({ content }: { content: InlineText[] }) {
  return (
    <>
      {content.map((part, i) =>
        part.bold ? (
          // Hanken is loaded at 400 and 500 only, so emphasis is medium weight, never a synthesised bold.
          <strong key={i} className="font-medium">
            {part.text}
          </strong>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

/**
 * Spacing follows the source rich text: paragraphs sit 20px apart, headings open 40px of space,
 * while sub-headings, pull quotes and lists run straight on.
 */
function spacing(block: ArticleBlock, previous: ArticleBlock | undefined) {
  if (!previous) return "";
  switch (block.type) {
    case "h2":
    case "image":
      return "mt-10";
    case "h3":
    case "quote":
    case "list":
      return previous.type === "image" ? "mt-10" : "mt-5";
    default:
      return previous.type === "image" ? "mt-10" : "mt-5";
  }
}

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="type-body text-foreground">
      {blocks.map((block, i) => {
        const className = spacing(block, blocks[i - 1]);
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i} className={className}>
                <Inline content={block.content} />
              </p>
            );
          case "quote":
            return (
              <blockquote key={i} className={className}>
                <p className="article-quote">
                  <Inline content={block.content} />
                </p>
              </blockquote>
            );
          case "h2":
            return (
              <h2
                key={i}
                className={`font-display text-[28px] font-light leading-[1.2] tracking-[-0.02em] tablet:text-[32px] desktop:text-[40px] ${className}`}
              >
                <Inline content={block.content} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className={`type-nav ${className}`}>
                <Inline content={block.content} />
              </h3>
            );
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List key={i} className={`pl-5 marker:text-muted ${block.ordered ? "list-decimal" : "list-disc"} ${className}`}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline content={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "image":
            return (
              <div
                key={i}
                className={`relative w-full overflow-hidden rounded-lg bg-raised ${className}`}
                style={{ aspectRatio: `${block.width} / ${block.height}` }}
              >
                <MediaImage src={block.src} alt={block.alt} sizes="(min-width: 840px) 800px, 100vw" />
              </div>
            );
        }
      })}
    </div>
  );
}
