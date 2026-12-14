import Link from "next/link";
import { footerNav } from "@/data/site";
import { MediaImage } from "@/components/ui/MediaImage";
import { NewsletterForm } from "./NewsletterForm";
import { Wordmark } from "./Wordmark";

/** Source layout on a walnut ground. Copy: docs/revamp/COPY.md section 2.3. The year is computed. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="dark" className="bg-footer-background text-cream">
      <div className="frame px-2.5 pb-5 pt-10 tablet:px-5 desktop:pt-20">
        <div className="flex flex-col gap-10 tablet:gap-14 desktop:flex-row-reverse desktop:justify-between">
          <div className="flex w-full flex-col gap-5 desktop:max-w-[570px] desktop:gap-[46px]">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap items-center justify-between gap-x-3">
                {footerNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="type-nav relative inline-block p-0.5 transition-opacity duration-(--motion-link-duration) ease-quiet before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] hover:opacity-60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="relative aspect-[570/350] w-full overflow-hidden rounded tablet:rounded-lg">
              <MediaImage
                src="/images/footer/teasel-newsletter.webp"
                alt="An oak bench and a linen cushion beneath a window in low evening light"
                sizes="(min-width: 1200px) 570px, 100vw"
              />
            </div>
          </div>

          {/* Phone: newsletter sits right-aligned above the copyright. Tablet: side by side. Desktop: a column. */}
          <div className="flex w-full flex-col tablet:flex-row tablet:items-end tablet:justify-between desktop:max-w-[373px] desktop:flex-col desktop:items-stretch desktop:justify-start">
            <div className="ml-auto w-full max-w-[373px] tablet:ml-0">
              <h2 className="type-subsection text-surface">A letter from the bench</h2>
              <p className="mt-5 text-[16px] leading-[1.2] text-cream-muted">
                A short letter when a new piece leaves the bench, and now and then a note on how we make it. A few a
                year.
              </p>
              <NewsletterForm />
            </div>
            <p className="type-small mt-10 text-cream-muted tablet:mt-0 desktop:mt-auto">
              © {year} Teasel Studio
            </p>
          </div>
        </div>

        <Wordmark label="Teasel" className="mt-2.5 block h-auto w-full tablet:mt-14" />
      </div>
    </footer>
  );
}
