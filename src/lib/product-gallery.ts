import type { CatalogProduct } from "./product-catalog";
import contextViews from "./product-gallery-context.json";
import { outerwearStyles } from "./outerwear";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  detail?: boolean;
};

// Add only published, visually verified assets. Keep entries in display order;
// the catalogue's existing studio image is always the first frame.
export const productGalleryImages: Readonly<Record<string, readonly GalleryImage[]>> = Object.fromEntries(
  [
    ...contextViews.map((slug) => [slug, [{
      src: `/media/catalogue-context/${slug}.webp`,
      alt: "Alternate catalogue view in a sample-room setting",
      caption: "AI-generated catalogue view. Not a client-order photo.",
    }]]),
    ...outerwearStyles.map(({ id }) => [id, [{
      src: `/media/outerwear/${id}-alternate.webp`,
      alt: "Three-quarter studio view of the jacket construction",
      caption: "AI-generated catalogue view. Not a client-order photo.",
    }]]),
  ],
);

export function getProductGallery(product: Pick<CatalogProduct, "slug" | "name" | "image">) {
  const images: GalleryImage[] = [{
    src: product.image,
    alt: `${product.name}, illustrative studio image`,
    caption: "AI-generated studio illustration. Confirm exact colour and finish when requesting a quote.",
  }];
  const seen = new Set([product.image]);
  for (const image of productGalleryImages[product.slug] ?? []) {
    if (!image.src || !image.alt || seen.has(image.src)) continue;
    seen.add(image.src);
    images.push({ ...image, alt: `${product.name}: ${image.alt}` });
  }
  if (images.length === 1) {
    images.push({
      src: product.image,
      alt: `Detail from catalogue illustration: ${product.name}`,
      caption: "Detail from catalogue illustration. A closer crop of the same AI-generated image.",
      detail: true,
    });
  }
  return images;
}
