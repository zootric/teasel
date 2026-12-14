"use client";

import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { studio } from "@/lib/site";

/**
 * Runtime error page (COPY.md 2.10). It replaces the page, header and footer included, so it carries its own
 * way home: the wordmark links to the front page, and the same button that failed can be pressed again.
 */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="flex min-h-svh flex-col bg-background text-foreground">
      <div className="frame page-margin flex flex-1 flex-col pb-16 pt-4">
        <Link href="/" aria-label="Teasel, home" className="inline-flex min-h-11 w-fit items-center">
          <Wordmark label="" className="h-6 w-auto tablet:h-7" />
        </Link>

        <div className="my-auto max-w-[640px] py-16">
          <h1 className="type-display">Something slipped</h1>
          <p className="type-lead mt-6 text-muted">
            That page did not load properly. Try again, and if it keeps happening, write to {studio.email}.
          </p>
          <div className="mt-10 flex flex-col items-stretch gap-3 tablet:flex-row tablet:items-center tablet:gap-6">
            <Button onClick={reset}>Try again</Button>
            <TextLink href="/">Back to the start</TextLink>
          </div>
        </div>
      </div>
    </main>
  );
}
