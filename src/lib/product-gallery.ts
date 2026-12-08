import type { CatalogProduct } from "./product-catalog";
import contextViews from "./product-gallery-context.json";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  detail?: boolean;
};

// Add only published, visually verified assets. Keep entries in display order;
// the catalogue's existing studio image is always the first frame.
export const productGalleryImages: Readonly<Record<string, readonly GalleryImage[]>> = Object.fromEntries(
  contextViews.map((slug) => [slug, [{
    src: `/media/catalogue-context/${slug}.webp`,
    alt: "Alternate catalogue view in a sample-room setting",
    caption: "Alternate product illustration",
  }]]),
);

export function getProductGallery(product: Pick<CatalogProduct, "slug" | "name" | "image">) {
  const images: GalleryImage[] = [{
    src: product.image,
    alt: `${product.name}, illustrative studio image`,
    caption: "Studio illustration",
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
      caption: "Product detail",
      detail: true,
    });
  }
  return images;
}
