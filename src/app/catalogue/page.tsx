import Image from "next/image";
import Link from "next/link";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { catalogueEntries, catalogueGroups } from "@/lib/merch-range";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

const title = "Bulk Merch Catalogue";
const description = "Browse custom apparel, bags, drinkware, stationery, event essentials and corporate gifts. Request a quote for your quantity and delivery date.";
const hero = "/media/catalogue/studio-merch-hero.webp";
export const metadata = publicMetadata({ path: "/catalogue", title, description, image: hero });

export default function CataloguePage() {
  return (
    <WorkspaceShell eyebrow="PlotArmour Merch" title={title} description={description}>
      <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Catalogue", path: "/catalogue" }])]} />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 md:px-6">
        <section className="mb-9 grid overflow-hidden rounded-[26px] border fine-rule bg-surface sm:grid-cols-2" aria-label="How to order">
          <div className="order-2 self-center p-6 sm:order-1 sm:p-9">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">Pick the product. Make it yours.</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-text-soft">Start with a product or ready-made kit. Send your quantity, artwork and delivery date. We’ll confirm available variants, branding methods, minimums and lead time with your quote.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold">
              <Link className="inline-flex min-h-11 items-center text-accent-text underline underline-offset-4" href="/order">Request a custom quote</Link>
              <Link className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4" href="/bulk-corporate-jackets">Compare corporate jackets</Link>
              <Link className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4" href="/kits">View kit details</Link>
            </div>
          </div>
          <div className="relative order-1 min-h-48 bg-[#dfd9ce] sm:order-2 sm:min-h-64">
            <Image src={hero} fill preload sizes="(max-width: 640px) 96vw, 48vw" alt="Studio illustration of folded apparel, a steel tumbler, stationery and branded merchandise blanks" className="object-cover" />
          </div>
        </section>
        <p className="mb-4 text-sm text-text-soft">Studio illustrations are representative. Final samples, materials and finishes may vary.</p>
        <CatalogueBrowser entries={catalogueEntries} groups={catalogueGroups} />
      </main>
    </WorkspaceShell>
  );
}
