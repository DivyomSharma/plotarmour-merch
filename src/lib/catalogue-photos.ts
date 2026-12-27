import type { CatalogProduct } from "./product-catalog";
import { getProductGallery, type GalleryImage } from "./product-gallery";
import { getProductionSamples, productionSamples } from "./production-samples";
import references from "./catalogue-photo-references.json";

export type PhotoReference = GalleryImage & {
  source: string;
  rights: string;
};
const photoReferences: Record<string, PhotoReference[]> = references;
const kitComponents: Record<string, string[]> = {
  "college-fest": ["oversize-240gsm", "lanyard", "cotton-tote"],
  "employee-welcome": ["bottle-stationery-set", "cotton-tote", "oversize-240gsm"],
  "startup-swag": ["boxy-hoodie", "cap", "stickers", "laptop-sleeve"],
  "conference": ["notebook", "steel-bottle", "lanyard"],
  "executive-gift": ["premium-polo", "power-bank", "notebook-pen-set"],
  "travel-gift-set": ["luggage-tag", "passport-holder"],
};

function toPhoto(frame: GalleryImage): GalleryImage {
  return { src: frame.src, alt: frame.alt, caption: frame.caption, detail: frame.detail, credit: frame.credit, photo: true };
}

export function getReferencePhotos(slug: string): GalleryImage[] {
  const related = photoReferences[slug] ?? [];
  const direct = getProductionSamples(slug);
  // The raglan and crop photos were vetted from the supplied garment collection.
  const matchingExisting = slug === "raglan-tee" ? productionSamples.filter((sample) => sample.src.endsWith("/raglan.webp")) :
    slug === "baby-tee" ? productionSamples.filter((sample) => sample.src.endsWith("/crop-top.webp")) : [];
  const components = (kitComponents[slug] ?? []).flatMap((id) => {
    const candidate = (photoReferences[id] ?? [])[0] ?? getProductionSamples(id)[0];
    if (!candidate) return [];
    const frame = toPhoto(candidate);
    return [{ ...frame, caption: "Individual product reference; final kit contents and branding are confirmed with your quote. " + (frame.caption ?? "") }];
  });
  const seen = new Set<string>();
  return [...related.map(toPhoto), ...direct.map(toPhoto), ...matchingExisting.map((sample) => ({ ...toPhoto(sample), caption: sample.caption + "; exact fit and finish confirmed before order." })), ...components].filter((frame) => {
    if (seen.has(frame.src)) return false;
    seen.add(frame.src);
    return true;
  });
}

export function getCatalogueGallery(product: Pick<CatalogProduct, "slug" | "name" | "image">): GalleryImage[] {
  const photos = getReferencePhotos(product.slug);
  // The physical references are the first slides. Mockups remain clearly labelled as style references.
  const refs = getProductGallery(product);
  const seen = new Set<string>();
  return [...photos, ...refs].filter((frame) => {
    if (seen.has(frame.src)) return false;
    seen.add(frame.src);
    return true;
  });
}
