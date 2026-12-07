import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { catalogueEntries, catalogueGroups } from "@/lib/merch-range";
import { catalogProducts } from "@/lib/product-catalog";
import { kits } from "@/lib/kits";

describe("quote-only Merch catalogue", () => {
  it("keeps existing product and kit routes and removes duplicate IDs", () => {
    expect(new Set(catalogueEntries.map(({ id }) => id)).size).toBe(catalogueEntries.length);
    for (const { slug } of catalogProducts) expect(catalogueEntries.find(({ id }) => id === slug)?.href).toBe(`/products/${slug}`);
    for (const { slug } of kits) expect(catalogueEntries.find(({ id }) => id === slug)?.href).toBe(`/kits/${slug}`);
  });
  it("only exposes public merchandising facts and supported groups", () => {
    for (const item of catalogueEntries) {
      expect(catalogueGroups).toContain(item.group);
      expect(item.name.length).toBeLessThanOrEqual(80);
      expect(Object.keys(item).some((key) => /price|supplier|stock|vendor/i.test(key))).toBe(false);
    }
  });
  it("has a site-owned illustrative image for each listing", () => {
    for (const item of catalogueEntries) {
      expect(item.image).toMatch(/^\/media\//);
      expect(existsSync(path.join(process.cwd(), "public", item.image!)), item.id).toBe(true);
    }
  });
});
