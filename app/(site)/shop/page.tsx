import type { Metadata } from "next";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { PageHeading } from "@/components/ui/PageHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Common Ground by Teasel: nine solid wood pieces, made to order in white oak, ash and walnut, from a $110 serving board to a $3,400 dining table.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeading
        title="All nine pieces"
        intro="Nine pieces in solid wood, made to order."
      />
      <section aria-label="Pieces" className="frame page-margin pb-20 pt-[60px] tablet:pt-20">
        <ProductGrid products={products} priorityCount={1} />
      </section>
    </>
  );
}
