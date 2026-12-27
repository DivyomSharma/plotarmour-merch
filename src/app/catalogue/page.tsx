import Link from "next/link";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { catalogueEntries, catalogueGroups } from "@/lib/merch-range";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

const title = "Bulk Merch Catalogue";
const description = "Customise apparel, drinkware, bags, print, gifts and more for your team or event.";
export const metadata = publicMetadata({ path: "/catalogue", title, description, image: "/media/catalogue/studio-merch-hero.webp" });

export default async function CataloguePage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const { category, q } = await searchParams;
  return (
    <WorkspaceShell eyebrow="PlotArmour Merch" title={title} description={description} compact>
      <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Catalogue", path: "/catalogue" }])]} />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-5 md:px-6">
        <CatalogueBrowser entries={catalogueEntries} groups={catalogueGroups} initialCategory={typeof category === "string" ? category : ""} initialQuery={typeof q === "string" ? q : ""} />
        <section className="mt-12 border-t fine-rule pt-6">
          <h2 className="font-display text-2xl font-semibold text-foreground">Need something different?</h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-text-soft">Send us a brief, quantities, branding and your delivery date. We will confirm the right product and quote before production.</p>
          <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
            <Link className="underline underline-offset-4" href="/order">Request a custom quote</Link>
            <Link className="underline underline-offset-4" href="/bulk-corporate-jackets">Compare corporate jackets</Link>
            <Link className="underline underline-offset-4" href="/kits">Explore kits</Link>
          </div>
        </section>
      </main>
    </WorkspaceShell>
  );
}
