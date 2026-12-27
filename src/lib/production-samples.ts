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
    productSlug: "varsity-jacket",
    src: "/media/production-samples/varsity-jacket.webp",
    alt: "Black varsity sample with a snap front and striped rib trim",
    caption: "Varsity construction reference: 350 GSM sample, not the 320 GSM listing",
  },
  {
    productSlug: "oversize-240gsm",
    src: "/media/production-samples/oversize-front.webp",
    alt: "A rack of plain oversized T-shirts in several colours",
    caption: "Oversized tee colour and drape reference",
  },
  {
    productSlug: "cotton-polo",
    src: "/media/production-samples/polo-texture.webp",
    alt: "Close-up of the collar and buttons on a blue polo",
    caption: "Polo collar and placket reference",
  },
  {
    productSlug: "acidwash-oversize",
    src: "/media/production-samples/acid.webp",
    alt: "Close-up of the seam and texture on a charcoal acid-wash tee",
    caption: "Acid-wash finish and seam detail",
  },
  {
    productSlug: "zip-hoodie",
    src: "/media/production-samples/zip.webp",
    alt: "Close-up of an open dark zip hoodie showing the zip and inner fabric",
    caption: "Zip hoodie construction and inner finish",
  },
  {
    productSlug: "shorts",
    src: "/media/production-samples/shorts.webp",
    alt: "Teal drawstring shorts hanging from the waistband",
    caption: "Shorts waistband and drawstring reference",
  },
  {
    productSlug: "varsity-jacket",
    src: "/media/production-samples/varsity-rear.webp",
    alt: "Close-up of a black varsity jacket sleeve and striped cuff",
    caption: "Related varsity sample: sleeve, cuff and snap detail",
  },
  {
    productSlug: null,
    src: "/media/production-samples/raglan.webp",
    alt: "Black and white raglan T-shirt hanging against a light wall",
    caption: "Contrast-sleeve raglan reference",
  },
  {
    productSlug: null,
    src: "/media/production-samples/crop-top.webp",
    alt: "Black, white and pink cropped T-shirts arranged on a wood surface",
    caption: "Cropped tee silhouette reference",
  },
] as const satisfies readonly (GalleryImage & { productSlug: string | null })[];

export function getProductionSamples(slug: string): readonly GalleryImage[] {
  return productionSamples.filter((sample) => sample.productSlug === slug);
}
