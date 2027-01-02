import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { promotionalOptions } from "./promotional-range";
import { catalogueEntries } from "./merch-range";
import { getCatalogueGallery, getReferencePhotos } from "./catalogue-photos";
import references from "./catalogue-photo-references.json";

describe("catalogue photo provenance", () => {
  it("maps only existing options to referenced, present files", () => {
    for (const [slug, photos] of Object.entries(references)) {
      expect(catalogueEntries.some(({ id }) => id === slug), slug).toBe(true);
      for (const photo of photos) {
        expect(photo.caption.length).toBeGreaterThan(0);
        expect(photo.source.length).toBeGreaterThan(0);
        expect(photo.rights.length).toBeGreaterThan(0);
        expect(existsSync(join(process.cwd(), "public", photo.src)), photo.src).toBe(true);
      }
    }
  });
  it.each(catalogueEntries)("shows real photos first when available for $name", (entry) => {
    expect(entry.image).toBeDefined();
    const images = getCatalogueGallery({ slug: entry.id, name: entry.name, image: entry.image! });
    expect(images.length).toBeGreaterThan(0);
    if (getReferencePhotos(entry.id).length) expect(images[0]?.photo).toBe(true);
    else expect(images[0]?.photo).toBeFalsy();
    expect(new Set(images.map(({ src }) => src)).size).toBe(images.length);
  });
  it("keeps the known physical-photo coverage and enumerates honest gaps", () => {
    expect(catalogueEntries).toHaveLength(97 + promotionalOptions.length);
    const gaps = catalogueEntries.filter(({ id }) => getReferencePhotos(id).length === 0).map(({ id }) => id).sort();
    expect(gaps).toEqual(["dual-zip-hoodie","ombre-tee","raw-hem-tee","rigid-gift-box","ringer-tee","slub-tee", ...promotionalOptions.map(({ id }) => id)].sort());
  });
  it("preserves the varsity sample weight distinction", () => {
    expect(getReferencePhotos("varsity-jacket").some(({ caption }) => caption?.includes("not the 320 GSM listing"))).toBe(true);
  });
});
