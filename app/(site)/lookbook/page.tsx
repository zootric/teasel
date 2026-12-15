import type { Metadata } from "next";
import { LookbookGallery } from "@/components/lookbook/LookbookGallery";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Ten photographs of the nine Common Ground pieces in the rooms they are made for, and of the workshop bench where each one begins.",
  alternates: { canonical: "/lookbook" },
};

export default function LookbookPage() {
  return (
    <>
      <PageHeading title="The rooms" />
      <section aria-label="Lookbook" className="frame page-margin pb-20 pt-[60px] tablet:pt-20">
        <LookbookGallery />
      </section>
    </>
  );
}
