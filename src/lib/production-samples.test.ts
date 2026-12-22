import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalogProducts } from "./product-catalog";
import { getProductionSamples, productionSamples } from "./production-samples";

describe("real garment photos", () => {
  it("validates unique WebP files and any associated catalogue routes", () => {
    const slugs = new Set(catalogProducts.map(({ slug }) => slug));
    expect(new Set(productionSamples.map(({ src }) => src)).size).toBe(productionSamples.length);
    for (const { productSlug, src, alt, caption } of productionSamples) {
      if (productSlug !== null) expect(slugs.has(productSlug)).toBe(true);
      expect(alt).not.toBe("");
      expect(caption).not.toBe("");
      const bytes = readFileSync(join(process.cwd(), "public", src.slice(1)));
      expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
      expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
    }
  });

  it("only returns matched photos and distinguishes the varsity reference specification", () => {
    expect(getProductionSamples("cotton-polo")).toHaveLength(1);
    expect(getProductionSamples("zip-hoodie")).toHaveLength(1);
    expect(getProductionSamples("kids-round-neck")).toEqual([]);
    expect(productionSamples.length).toBeGreaterThanOrEqual(10);
    expect(getProductionSamples("varsity-jacket")[0]?.caption).toContain("not the 320 GSM listing");
  });
});
