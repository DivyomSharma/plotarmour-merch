"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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

export function CatalogueBrowser({ entries, groups }: { entries: CatalogueEntry[]; groups: readonly string[] }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = entries.filter((entry) => {
    const haystack = [entry.name, entry.group, entry.detail, entry.search || ""].join(" ").toLowerCase();
    return (!category || category === entry.group) && terms.every((term) => haystack.includes(term));
  });

  return (
    <>
      <div className="rounded-[24px] border fine-rule bg-surface p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            Search products
            <input className="min-h-12 w-full rounded-xl border fine-rule bg-background px-4 text-base placeholder:text-text-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try varsity jacket, tumbler or tote" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-foreground">
            Category
            <select className="min-h-12 w-full rounded-xl border fine-rule bg-background px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {groups.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 text-sm">
          <p role="status" className="text-text-soft">{visible.length} {visible.length === 1 ? "listing" : "listings"}</p>
          {(category || query) && <button className="min-h-11 px-2 text-foreground underline underline-offset-4" type="button" onClick={() => { setCategory(""); setQuery(""); }}>Clear filters</button>}
        </div>
      </div>

      {!visible.length && <p className="mt-8 rounded-2xl border fine-rule p-5 text-text-soft">No matches. Try another search, or <Link className="text-foreground underline" href="/order">ask about a custom item</Link>.</p>}
      {groups.map((group) => {
        const products = visible.filter((entry) => entry.group === group);
        if (!products.length) return null;
        return (
          <section key={group} className="mt-12" aria-label={group}>
            <h2 className="mb-5 font-display text-3xl tracking-tight text-foreground">{group}</h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((entry) => (
                <li key={entry.id} className="flex min-w-0 flex-col rounded-[22px] border fine-rule bg-surface p-4 sm:p-5">
                  <div className="flex flex-1 items-start gap-4">
                    {entry.image && (
                      <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#dfd9ce]">
                        <Image fill src={entry.image} alt="" sizes="72px" className="object-contain" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-6 text-foreground">{entry.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-text-soft">{entry.detail}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 text-sm font-semibold">
                    <Link className="inline-flex min-h-11 items-center text-accent-text underline underline-offset-4" href={`/order?kit=${encodeURIComponent(entry.name)}`} aria-label={`Get a quote for ${entry.name}`}>Get a quote</Link>
                    {entry.href && <Link className="inline-flex min-h-11 items-center text-text-soft underline underline-offset-4" href={entry.href} aria-label={`See details for ${entry.name}`}>Details</Link>}
                    {entry.madeToQuote && <span className="text-xs font-normal text-text-soft">Options confirmed by quote</span>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
