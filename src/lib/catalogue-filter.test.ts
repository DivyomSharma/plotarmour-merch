import { describe, expect, it } from "vitest";
import { catalogueEntries } from "./merch-range";
import { filterCatalogue } from "./catalogue-filter";

describe("shareable catalogue filters", () => {
  it("preserves every listing when unfiltered", () => {
    expect(filterCatalogue(catalogueEntries, "", "")).toHaveLength(catalogueEntries.length);
  });
  it("matches the product rather than every result in a group containing the query", () => {
    const results = filterCatalogue(catalogueEntries, "Bottles, mugs & tumblers", "tumbler");
    expect(results.map(({ id }) => id)).toEqual(["handled-tumbler"]);
  });
  it("matches multiple search words and existing product code", () => {
    expect(filterCatalogue(catalogueEntries, "", "hood320-1").map(({ id }) => id)).toContain("hoodie-320gsm-black");
    expect(filterCatalogue(catalogueEntries, "", "zip hoodie").length).toBeGreaterThan(0);
    expect(filterCatalogue(catalogueEntries, "", "no matching product anywhere")).toHaveLength(0);
  });
});
