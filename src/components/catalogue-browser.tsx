"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShareLink } from "./share-link";
import { filterCatalogue } from "@/lib/catalogue-filter";

export type CatalogueEntry = {
  id: string;
  name: string;
  group: string;
  detail: string;
  search?: string;
  image?: string;
  href?: string;
  madeToQuote?: boolean;
};

function ProductCard({ entry }: { entry: CatalogueEntry }) {
  const href = entry.href || "/order?kit=" + encodeURIComponent(entry.name);
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-xl border fine-rule bg-surface transition-colors hover:border-[color:var(--border-strong)]">
      <Link href={href} className="group flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent">
        {entry.image && <div className="relative aspect-square overflow-hidden bg-[#e5e0d8]">
          <Image fill src={entry.image} alt={entry.name + ", style reference"} sizes="(max-width: 640px) 46vw, (max-width: 1024px) 28vw, 20vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
        </div>}
        <div className="flex flex-1 flex-col px-3 pt-3 sm:px-4 sm:pt-4">
          <h3 className="text-sm font-semibold leading-5 text-foreground sm:text-base sm:leading-6">{entry.name}</h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-text-soft sm:text-sm">{entry.detail}</p>
          <span className="mt-2 text-xs font-semibold text-accent-text">View details <span aria-hidden>↗</span></span>
        </div>
      </Link>
      <div className="p-3 pt-2 sm:px-4 sm:pb-4">
        <Link className="flex min-h-11 items-center justify-center rounded-lg border fine-rule text-center text-xs font-semibold text-foreground hover:border-accent sm:text-sm" href={"/order?kit=" + encodeURIComponent(entry.name)} aria-label={"Get a quote for " + entry.name}>Get a quote</Link>
      </div>
    </li>
  );
}

export function CatalogueBrowser({ entries, groups, initialCategory = "", initialQuery = "" }: { entries: CatalogueEntry[]; groups: readonly string[]; initialCategory?: string; initialQuery?: string }) {
  const [category, setCategory] = useState(groups.includes(initialCategory) ? initialCategory : "");
  const [query, setQuery] = useState(initialQuery);
  const visible = filterCatalogue(entries, category, query);

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      const next = params.get("category") || "";
      setCategory(groups.includes(next) ? next : "");
      setQuery(params.get("q") || "");
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [groups]);

  function update(nextCategory: string, nextQuery: string) {
    setCategory(nextCategory);
    setQuery(nextQuery);
    const url = new URL(window.location.href);
    if (nextCategory) url.searchParams.set("category", nextCategory); else url.searchParams.delete("category");
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery); else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url.toString());
  }

  const count = (group: string) => group ? entries.filter((entry) => entry.group === group).length : entries.length;
  const choices = ["", ...groups];

  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <label className="grid min-w-[12rem] flex-1 gap-1.5 text-sm font-semibold text-foreground">
          Search products
          <input className="min-h-12 w-full rounded-lg border fine-rule bg-surface px-4 text-base placeholder:text-text-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" type="search" value={query} onChange={(event) => update(category, event.target.value)} placeholder="Search T-shirts, tumblers, notebooks…" />
        </label>
        <ShareLink title="PlotArmour Merch catalogue" label="Share catalogue" />
      </div>
      <nav aria-label="Merchandise categories" className="my-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {choices.map((group) => <button type="button" key={group} aria-pressed={category === group} onClick={() => update(group, query)} className={"min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold " + (category === group ? "border-accent bg-accent text-white" : "fine-rule bg-surface text-foreground")}>{group || "All products"} <span aria-hidden className="opacity-80">({count(group)})</span></button>)}
      </nav>
      <div className="grid min-w-0 gap-6 lg:mt-6 lg:grid-cols-[13.5rem_minmax(0,1fr)]">
        <aside className="hidden self-start lg:sticky lg:top-4 lg:block">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.13em] text-text-soft">Categories</h2>
          <nav aria-label="Filter by category" className="grid gap-1">
            {choices.map((group) => <button key={group} type="button" aria-pressed={category === group} onClick={() => update(group, query)} className={"flex min-h-12 items-center justify-between gap-2 rounded-lg px-3 text-left text-sm " + (category === group ? "bg-accent font-semibold text-white" : "hover:bg-surface-soft text-foreground")}>
              <span>{group || "All products"}</span><span aria-hidden className="text-xs opacity-80">{count(group)}</span>
            </button>)}
          </nav>
          <div className="mt-5 border-t fine-rule pt-4 text-xs leading-5 text-text-soft">Personalise each product with your branding. Final variants and availability confirmed with your quote.</div>
        </aside>
        <div className="min-w-0" id="products">
          <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-sm font-medium text-text-soft">{visible.length} {visible.length === 1 ? "product" : "products"}{category ? " · " + category : ""}</p>
            {(category || query) && <button className="min-h-10 text-sm font-semibold underline underline-offset-4" type="button" onClick={() => update("", "")}>Clear filters</button>}
          </div>
          {!visible.length && <div className="rounded-xl border fine-rule p-6"><h2 className="font-semibold">No matching products</h2><p className="mt-2 text-sm text-text-soft">Try another search or <Link className="font-semibold text-foreground underline" href="/order">ask about a custom item</Link>.</p></div>}
          {(query.trim() || category) ? <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">{visible.map((entry) => <ProductCard key={entry.id} entry={entry} />)}</ul> : groups.map((group) => {
            const products = visible.filter((entry) => entry.group === group);
            if (!products.length) return null;
            return <section key={group} className="mb-9" aria-label={group}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{group}</h2>
                <button type="button" className="min-h-11 shrink-0 text-xs font-semibold underline underline-offset-4 sm:text-sm" onClick={() => update(group, "")}>View all {products.length}</button>
              </div>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">{products.slice(0, 4).map((entry) => <ProductCard key={entry.id} entry={entry} />)}</ul>
            </section>;
          })}
          <p className="mt-5 text-xs leading-5 text-text-soft">Catalogue imagery shows representative styles. Final colour, artwork and construction are agreed before production.</p>
        </div>
      </div>
    </>
  );
}
