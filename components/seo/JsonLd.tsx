import type { Article, Product } from "@/data/types";
import { absoluteUrl, legalName, ogImage, siteName, studio } from "@/lib/site";

type JsonLdData = Record<string, unknown>;

/**
 * Renders one structured data block. Server component, no client JavaScript.
 * `<` is escaped so a title can never close the script tag.
 *
 *   <JsonLd data={organizationJsonLd()} />
 *   <JsonLd data={[productJsonLd(product), breadcrumbJsonLd([...])]} />
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload.length === 1 ? payload[0] : payload).replace(/</g, "\\u003c") }}
    />
  );
}

/** Organization and local business details from COPY.md 5.4. Put on the home page. */
export function organizationJsonLd(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "FurnitureStore"],
    "@id": absoluteUrl("/#organization"),
    name: siteName,
    legalName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/teasel-wordmark.png"),
    image: absoluteUrl(ogImage.url),
    email: studio.email,
    description: "A small workshop making solid wood furniture to order in white oak, ash and walnut.",
    address: {
      "@type": "PostalAddress",
      streetAddress: studio.street,
      addressLocality: studio.locality,
      addressRegion: studio.regionCode,
      addressCountry: studio.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "16:00",
    },
  };
}

/** Pulls the first number out of a price string such as "$3,400" or "From $110". */
function priceValue(price: string): string | undefined {
  const match = price.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return match?.[0];
}

/** Product page. Pieces are made to order, so availability is PreOrder and the lead time is in the description. */
export function productJsonLd(
  product: Pick<Product, "slug" | "name" | "price" | "image" | "gallery" | "metaDescription" | "materials" | "type">,
  options: { currency?: string } = {},
): JsonLdData {
  const price = priceValue(product.price);
  const url = absoluteUrl(`/shop/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    url,
    description: product.metaDescription,
    category: product.type,
    material: product.materials.join(", "),
    image: [product.image, ...product.gallery].map((src) => absoluteUrl(src)),
    brand: { "@type": "Brand", name: siteName },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            url,
            price,
            priceCurrency: options.currency ?? "USD",
            availability: "https://schema.org/PreOrder",
            seller: { "@type": "Organization", name: legalName },
          },
        }
      : {}),
  };
}

/** Note (article) page. */
export function articleJsonLd(
  article: Pick<Article, "slug" | "title" | "excerpt" | "image" | "date" | "author">,
): JsonLdData {
  const url = absoluteUrl(`/blog/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.excerpt,
    url,
    mainEntityOfPage: url,
    image: [absoluteUrl(article.image)],
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Person", name: article.author.name },
    publisher: { "@type": "Organization", name: legalName, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/teasel-wordmark.png") } },
  };
}

export type Crumb = { name: string; path: string };

/** Breadcrumb trail, first crumb first: [{ name: "Shop", path: "/shop" }, { name: product.name, path: `/shop/${slug}` }]. Home is added for you. */
export function breadcrumbJsonLd(trail: Crumb[]): JsonLdData {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
