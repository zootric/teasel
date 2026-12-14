import Link from "next/link";
import { contactEmail } from "@/data/site";

/**
 * Phone enquiry panel, styled like the source's cart panel (a centred label, one muted sentence, a link and
 * the studio email on the walnut bar). Teasel has no cart: every piece is made to order, so the first step
 * is a conversation (COPY.md 2.2).
 */
export function EnquiryPanel({ onClose }: { onClose: () => void }) {
  return (
    <div id="enquiry-panel" role="region" aria-label="Enquiries" className="anim-panel pb-10 pt-6 text-center text-cream">
      <p className="type-label">Start an enquiry</p>
      <p className="type-body mx-auto mt-3 max-w-[300px] text-cream-muted">
        Every piece is made to order, so the first step is a conversation. Choose a piece and send us a note, or
        write to us directly.
      </p>
      <div className="mt-6 flex flex-col items-center gap-3">
        <Link
          href="/shop"
          onClick={onClose}
          className="type-label relative inline-flex items-center p-0.5 before:absolute before:-inset-3 before:content-['']"
        >
          Choose a piece
        </Link>
        <a
          href={`mailto:${contactEmail}`}
          className="type-small relative text-cream-muted underline underline-offset-4 before:absolute before:-inset-3 before:content-['']"
        >
          {contactEmail}
        </a>
      </div>
    </div>
  );
}
