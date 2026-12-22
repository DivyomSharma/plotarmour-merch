import type { GalleryImage } from "./product-gallery";

// Physical garment photos from the PlotArmour sample collection. These
// references complement (and never replace) the listing's specifications.
export const productionSamples = [
  {
    productSlug: "oversize-240gsm",
    src: "/media/production-samples/oversize-240gsm.webp",
    alt: "Close-up of a sand-coloured oversized T-shirt with a ribbed crew neck",
    caption: "Oversized tee: ribbed neckline and stitching",
  },
  {
    productSlug: "cotton-polo",
    src: "/media/production-samples/cotton-polo.webp",
    alt: "Front view of a black polo sample worn with blue jeans",
    caption: "Black matty polo: worn fit and placket",
  },
  {
    productSlug: "varsity-jacket",
    src: "/media/production-samples/varsity-jacket.webp",
    alt: "Black varsity sample with a snap front and striped rib trim",
    caption: "Varsity construction reference: 350 GSM sample, not the 320 GSM listing",
  },
] as const satisfies readonly (GalleryImage & { productSlug: string })[];

export function getProductionSamples(slug: string): readonly GalleryImage[] {
  return productionSamples.filter((sample) => sample.productSlug === slug);
}
