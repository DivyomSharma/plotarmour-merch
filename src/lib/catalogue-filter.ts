import type { CatalogueEntry } from "@/components/catalogue-browser";

export function filterCatalogue(entries: readonly CatalogueEntry[], category: string, query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    const haystack = [entry.name, entry.detail, entry.search || ""].join(" ").toLowerCase();
    return (!category || category === entry.group) && terms.every((term) => haystack.includes(term));
  });
}
