import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/shop/EnquiryForm";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { EnquireButton, ProductDetails, ProductTitle } from "@/components/shop/ProductInformation";
import { RelatedProducts } from "@/components/shop/RelatedProducts";
import { breadcrumbJsonLd, JsonLd, productJsonLd } from "@/components/seo/JsonLd";
import { MediaImage } from "@/components/ui/MediaImage";
import { TextLink } from "@/components/ui/TextLink";
import { getProduct, getRelatedProducts, products } from "@/data/products";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const path = `/shop/${product.slug}`;
  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: product.metaTitle,
      description: product.metaDescription,
      images: [{ url: product.image, width: 1024, height: 1536, alt: product.alt }],
    },
    twitter: { card: "summary_large_image", title: product.metaTitle, description: product.metaDescription, images: [product.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug);
  // Without a webhook the enquiry form hands off to the visitor's email app (COPY.md 3.4).
  const delivery = process.env.ENQUIRY_WEBHOOK_URL ? "webhook" : "mailto";

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product),
          breadcrumbJsonLd([
            { name: "Shop", path: "/shop" },
            { name: product.name, path: `/shop/${product.slug}` },
          ]),
        ]}
      />

      <article className="frame page-margin pt-[var(--page-top)]">
        <nav aria-label="Breadcrumb" className="type-small mb-5 flex items-center gap-2 text-muted">
          <TextLink href="/shop" inline>
            Shop
          </TextLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="flex flex-col gap-5 desktop:flex-row">
          <div className="relative aspect-[570/600] w-full shrink-0 overflow-hidden rounded-2xl bg-sunken desktop:w-[570px] desktop:self-start">
            <MediaImage
              src={product.image}
              alt={product.alt}
              priority
              sizes="(min-width: 1200px) 570px, 100vw"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="order-1 tablet:order-2 tablet:mt-10">
              <ProductTitle product={product} />
            </div>
            <div className="order-2 mt-10 tablet:order-1 tablet:mt-0">
              <ProductDetails product={product} />
            </div>
            <div className="order-3 mt-10 flex">
              <EnquireButton />
            </div>
          </div>
        </div>
      </article>

      <EnquiryForm product={{ slug: product.slug, name: product.name, price: product.price }} delivery={delivery} />

      <div className="mt-14">
        <ProductGallery product={product} />
      </div>

      <div className="mt-20 pb-10 tablet:mt-40 tablet:pb-20">
        <RelatedProducts products={related} />
      </div>
    </>
  );
}
