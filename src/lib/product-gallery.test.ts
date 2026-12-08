import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalogueEntries } from "./merch-range";
import { getProductGallery, productGalleryImages } from "./product-gallery";

describe("catalogue image gallery", () => {
  it("has an individually rendered alternate view for every current listing", () => {
    expect(Object.keys(productGalleryImages).sort()).toEqual(catalogueEntries.map(({ id }) => id).sort());
  });

  it.each(catalogueEntries)("starts $name with its existing product image", (product) => {
    expect(product.image).toBeDefined();
    if (!product.image) throw Error(`Catalogue image missing: ${product.id}`);
    const frames = getProductGallery({ slug: product.id, name: product.name, image: product.image });
    expect(existsSync(join(process.cwd(), "public", product.image)), product.image).toBe(true);
    expect(frames[0]?.src).toBe(product.image);
    expect(frames[0]?.caption).toBe("Studio illustration");
    expect(frames).toHaveLength(2);
    if (productGalleryImages[product.id]) {
      expect(frames[1]?.src).not.toBe(product.image);
      expect(frames[1]?.caption).toBe("Alternate product illustration");
    } else {
      expect(frames[1]).toMatchObject({ src: product.image, detail: true });
      expect(frames[1]?.caption).toBe("Product detail");
    }
    const fullFrames = frames.filter((frame) => !frame.detail);
    expect(new Set(fullFrames.map(({ src }) => src)).size).toBe(fullFrames.length);
  });

  it("maps only known products to distinct, present, described public images", () => {
    for (const [slug, frames] of Object.entries(productGalleryImages)) {
      const product = catalogueEntries.find((entry) => entry.id === slug);
      expect(product, slug).toBeDefined();
      expect(new Set([product?.image, ...frames.map(({ src }) => src)]).size).toBe(frames.length + 1);
      for (const { src, alt } of frames) {
        expect(src).toMatch(/^\/media\//);
        expect(alt.trim()).not.toBe("");
        expect(existsSync(join(process.cwd(), "public", src)), src).toBe(true);
      }
    }
  });
});
