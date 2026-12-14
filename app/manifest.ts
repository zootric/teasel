import type { MetadataRoute } from "next";

// Brand: docs/revamp/BRAND.md. Icons are the wordmark's first letter on walnut.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Teasel",
    short_name: "Teasel",
    description: "Made-to-order solid wood furniture, made slowly, to stay.",
    start_url: "/",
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
