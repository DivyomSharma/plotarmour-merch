import type { MetadataRoute } from "next";
import { kits } from "@/lib/kits";
import { merchGuides } from "@/lib/merch-guides";
import { catalogProducts } from "@/lib/product-catalog";
import { corporateJacketsPath, jacketGuidePath, outerwearStyles } from "@/lib/outerwear";
import { merchSiteUrl } from "@/lib/public-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, merchSiteUrl).href;
  return [
    { url: url("/") },
    { url: url("/catalogue"), images: [url("/media/catalogue/studio-merch-hero.webp")] },
    { url: url(corporateJacketsPath), images: outerwearStyles.map((style) => url(style.image)) },
    ...outerwearStyles.map((style) => ({ url: url(style.href), images: [url(style.image)] })),
    { url: url("/kits") },
    ...kits.map((kit) => ({ url: url(`/kits/${kit.slug}`), images: [url(kit.coverImage)] })),
    ...catalogProducts.map((product) => ({ url: url(`/products/${product.slug}`), images: [url(product.image)] })),
    { url: url("/guides") },
    { url: url(jacketGuidePath), images: [url(outerwearStyles[1].image)] },
    ...merchGuides.map((guide) => ({
      url: url(`/guides/${guide.slug}`),
      lastModified: guide.published,
      images: [url(guide.image)],
    })),
  ];
}
