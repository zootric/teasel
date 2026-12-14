import type { Metadata } from "next";
import { LookbookGallery } from "@/components/lookbook/LookbookGallery";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Lookbook",
  description:
    "Nine Common Ground pieces in the rooms they are made for, from the long table to the front door, and the workshop bench where each one begins. Ten photographs.",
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
