import { ProductGridSkeleton } from "@/components/shop/ProductGridSkeleton";

export default function ShopLoading() {
  return (
    <>
      <div className="frame page-margin pt-[var(--page-top)]">
        <div className="skeleton h-14 w-3/5 tablet:h-24 tablet:w-2/5" />
        <div className="skeleton mt-4 h-5 w-4/5 tablet:w-2/5" />
        <hr className="rule mt-5 tablet:mt-10" />
      </div>
      <div className="frame page-margin pb-20 pt-[60px] tablet:pt-20">
        <ProductGridSkeleton />
      </div>
    </>
  );
}
