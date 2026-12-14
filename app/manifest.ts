import type { MetadataRoute } from "next";

// Brand: docs/revamp/BRAND.md section 3. Icons are the wordmark's first letter on walnut.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Teasel",
    short_name: "Teasel",
    description: "Solid wood furniture, made to order in white oak, ash and walnut. Made slowly, kept for good.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#EAE3D7",
    theme_color: "#3A2A1F",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
