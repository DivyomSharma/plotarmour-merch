import Image from "next/image";
import Link from "next/link";
import { catalogueEntries } from "@/lib/merch-range";

const quoteStyle = "inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-accent px-4 text-center text-sm font-semibold text-white transition-colors hover:bg-accent/90";
const waStyle = "inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border fine-rule bg-surface px-4 text-center text-sm font-semibold text-foreground hover:border-accent";

export function ProductActions({ quoteHref, whatsappHref }: { quoteHref: string; whatsappHref: string }) {
  return (<>
    <div className="mt-4 flex flex-wrap gap-2">
      <Link href={quoteHref} className={quoteStyle}>Get a quote</Link>
      <a href={whatsappHref} className={waStyle}>WhatsApp</a>
    </div>
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t fine-rule bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <Link href={quoteHref} className={quoteStyle}>Get a quote</Link>
      <a href={whatsappHref} className={waStyle}>WhatsApp</a>
    </div>
  </>);
}

export function RelatedCatalogue({ id }: { id: string }) {
  const group = catalogueEntries.find((item) => item.id === id)?.group;
  if (!group) return null;
  const entries = catalogueEntries.filter((item) => item.group === group && item.id !== id && item.image && item.href).slice(0,4);
  return (
    <section className="mt-12 border-t fine-rule pt-7" aria-label="Related products">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-2xl font-semibold text-foreground">Explore similar products</h2><Link className="text-sm font-semibold underline underline-offset-4" href={"/catalogue?category=" + encodeURIComponent(group)}>View category</Link></div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {entries.map((entry) => <li key={entry.id} className="overflow-hidden rounded-xl border fine-rule bg-surface"><Link href={entry.href!} className="block"><div className="relative aspect-square bg-[#e5dfd4]"><Image src={entry.image!} alt={entry.name + ", style reference"} fill sizes="(max-width: 768px) 45vw, 22vw" className="object-contain" /></div><h3 className="p-3 text-sm font-semibold text-foreground">{entry.name}</h3></Link></li>)}
      </ul>
    </section>
  );
}
