import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { catalogueEntries } from "./merch-range";
import { promotionalOptions, promotionalExisting, getPromotionalDetails } from "./promotional-range";
import { filterCatalogue } from "./catalogue-filter";
import { getCatalogueGallery, getReferencePhotos } from "./catalogue-photos";

describe("expanded event and travel assortment", () => {
  it("retains the 97 original listings and adds 15 distinct quote-only families", () => {
    expect(promotionalOptions).toHaveLength(15);
    expect(catalogueEntries).toHaveLength(112);
    expect(new Set(catalogueEntries.map(({ id }) => id)).size).toBe(catalogueEntries.length);
  });
  it.each(promotionalOptions)("publishes only a valid quote route and style reference: $name", (option) => {
    const entry = catalogueEntries.find(({ id }) => id === option.id)!;
    expect(entry.madeToQuote).toBe(true);
    expect(entry.href).toBe(`/catalogue/${option.id}`);
    expect(existsSync(join(process.cwd(), "public", entry.image!))).toBe(true);
    expect(getReferencePhotos(entry.id)).toHaveLength(0);
    expect(getCatalogueGallery({ slug: entry.id, name: entry.name, image: entry.image! })[0].photo).toBeFalsy();
    expect(getPromotionalDetails(entry.id)?.specs.length).toBeGreaterThan(0);
  });
  it("searches relevant option terminology and preserves existing routes", () => {
    expect(filterCatalogue(catalogueEntries, "", "tyvek 25mm").map(({ id }) => id)).toContain("paper-wristband");
    expect(filterCatalogue(catalogueEntries, "", "yoyo").map(({ id }) => id)).toContain("metal-badge-reel");
    expect(filterCatalogue(catalogueEntries, "", "58mm").map(({ id }) => id)).toContain("pin-badge");
    expect(filterCatalogue(catalogueEntries, "Bags & travel", "airplane").map(({ id }) => id)).toContain("silicone-luggage-tag");
    expect(filterCatalogue(catalogueEntries, "", "cigarette lighter")).toHaveLength(0);
    for (const id of Object.keys(promotionalExisting)) expect(catalogueEntries.filter((entry) => entry.id === id)).toHaveLength(1);
  });
});
