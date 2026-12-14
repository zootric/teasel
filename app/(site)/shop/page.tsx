import type { Metadata } from "next";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { PageHeading } from "@/components/ui/PageHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Nine solid wood pieces for the table, the soft corner and the door: Common Ground by Teasel. Made to order in white oak, ash and walnut, from $110 to $3,400.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeading
        title="All nine pieces"
        intro="Dining, living and entryway pieces in solid wood. Each one starts when you write to us."
      />
      <section aria-label="Pieces" className="frame page-margin pb-20 pt-[60px] tablet:pt-20">
        <ProductGrid products={products} priorityCount={1} />
      </section>
    </>
  );
}
