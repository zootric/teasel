"use client";

import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import { MediaCard } from "@/components/ui/MediaCard";
import { Reveal } from "@/components/ui/Reveal";
import { lookbook, lookbookCategories, roomLines } from "@/data/lookbook";

type Filter = (typeof lookbookCategories)[number];

/** The data keeps the short key "All"; the chip says what it means. */
const chipLabel = (category: Filter) => (category === "All" ? "All rooms" : category);

export function LookbookGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const entries = filter === "All" ? lookbook : lookbook.filter((entry) => entry.category === filter);
  const items = entries.map((entry) => ({ src: entry.image, alt: entry.caption }));

  const choose = (category: Filter) => {
    setFilter(category);
    setActive(null);
  };

  return (
    <>
      <div role="group" aria-label="Filter by room" className="flex flex-wrap gap-2.5">
        {lookbookCategories.map((category) => {
          const selected = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => choose(category)}
              className={`min-h-11 rounded px-6 py-3 text-[16px] leading-[1.6] tracking-[-0.02em] transition-colors duration-300 ${
                selected ? "bg-chip-active text-surface" : "bg-chip text-chip-text hover:bg-chip-hover"
              }`}
            >
              {chipLabel(category)}
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {entries.length} of {lookbook.length} photographs
      </p>
      {filter !== "All" && <p className="type-body mt-5 max-w-[60ch] text-muted">{roomLines[filter]}</p>}

      {entries.length === 0 ? (
        <div className="mt-10">
          <p className="type-body text-muted">Nothing in this room yet. Try another room, or see them all.</p>
          <button type="button" onClick={() => choose("All")} className="type-nav mt-3 min-h-11 border-b border-current">
            Show all rooms
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
          {entries.map((entry, i) => (
            <Reveal as="li" key={`${filter}-${entry.title}`}>
              <MediaCard
                image={entry.image}
                alt={entry.caption}
                title={entry.title}
                showView
                onClick={() => setActive(i)}
                preload={i === 0}
                className="h-[460px]"
                sizes="(min-width: 1200px) 25vw, (min-width: 810px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </ul>
      )}

      <Lightbox items={items} index={active} onChange={setActive} />
    </>
  );
}
