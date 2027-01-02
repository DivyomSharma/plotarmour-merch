import type { CatalogProduct } from "./product-catalog";
import contextViews from "./product-gallery-context.json";
import { outerwearStyles } from "./outerwear";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  detail?: boolean;
  photo?: boolean;
  credit?: { name: string; url: string; license?: string; licenseUrl?: string; modified?: boolean };
};

// Add only published, visually verified assets. Keep entries in display order;
// the catalogue's existing studio image is always the first frame.
export const productGalleryImages: Readonly<Record<string, readonly GalleryImage[]>> = Object.fromEntries(
  [
    ...contextViews.map((slug) => [slug, [{
      src: `/media/catalogue-context/${slug}.webp`,
      alt: "Alternate catalogue view in a sample-room setting",
      caption: "Alternative style reference. Final finish confirmed with your quote.",
    }]]),
    ...["keychain", "luggage-tag", "pin-badge"].map((slug) => [slug, [{
      src: `/media/catalogue/promotional/${slug}.webp`,
      alt: "Alternative product options, illustrated",
      caption: "Alternative style reference for formats and attachments; confirm the exact option with your quote.",
    }]]),
    ...outerwearStyles.map(({ id, secondImage }) => [id, [{
      src: secondImage,
      alt: "Front studio view of the garment construction",
      caption: "Alternative style reference. Final finish confirmed with your quote.",
    }]]),
  ],
);

export function getProductGallery(product: Pick<CatalogProduct, "slug" | "name" | "image">) {
  const images: GalleryImage[] = [{
    src: product.image,
    alt: `${product.name}, illustrative studio image`,
    caption: "Style reference. Confirm exact colour and finish when requesting a quote.",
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
      caption: "Closer crop of the same style reference.",
      detail: true,
    });
  }
  return images;
}
