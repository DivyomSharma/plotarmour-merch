import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogueProductGallery } from "@/components/catalogue-product-gallery";
import { getCatalogueGallery } from "@/lib/catalogue-photos";
import { ProductActions, RelatedCatalogue } from "@/components/catalogue-product-actions";
import { ShareLink } from "@/components/share-link";
import { WorkspaceShell } from "@/components/workspace-shell";
import { getKitBySlug, kits } from "@/lib/kits";
import { merchGuides } from "@/lib/merch-guides";
import { breadcrumbs, merchSiteUrl, publicMetadata } from "@/lib/public-seo";
import { StructuredData } from "@/components/structured-data";
import { buildWhatsAppLink } from "@/lib/contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return kits.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = getKitBySlug(slug);
  if (!kit) return {};
  return publicMetadata({ path: `/kits/${kit.slug}`, title: kit.name, description: kit.summary, image: getCatalogueGallery({ slug: kit.slug, name: kit.name, image: kit.coverImage })[0]?.src });
}

export default async function KitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kit = getKitBySlug(slug);
  if (!kit) notFound();
  const guide = merchGuides.find((item) => item.kit.slug === kit.slug);

  const gallery = getCatalogueGallery({ slug: kit.slug, name: kit.name, image: kit.coverImage });
  const quoteHref = "/order?kit=" + encodeURIComponent(kit.name);
  const whatsappHref = buildWhatsAppLink("Hi PlotArmour Merch, I would like a quote for the " + kit.name + ". " + merchSiteUrl + "/kits/" + kit.slug);
  return (
    <WorkspaceShell eyebrow="Curated merchandise kit" title={kit.name} description={kit.summary} compact>
      <main className="mx-auto max-w-7xl px-4 pb-32 pt-4 md:px-6 lg:pb-12">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><Link href="/catalogue" className="inline-flex min-h-11 items-center text-sm font-semibold text-text-soft underline underline-offset-4">← Back to catalogue</Link><ShareLink title={kit.name + " | PlotArmour Merch"} /></div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <CatalogueProductGallery images={gallery} label={"Images of " + kit.name} />
          <div className="min-w-0 space-y-5">
            <section className="rounded-xl border fine-rule bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">For {kit.audience}</p>
              <p className="mt-2 text-sm text-text-soft">Share headcount, branding and delivery date. We tailor contents and pricing to your brief.</p>
              <ProductActions quoteHref={quoteHref} whatsappHref={whatsappHref} />
            </section>
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold text-foreground">What is inside</h2>
              <ul className="mt-3 divide-y fine-rule">
                {kit.items.map((item) => <li key={item.name} className="flex justify-between gap-3 py-3 text-sm"><span>{item.name}</span><span className="text-right text-text-soft">{item.quantityPerHead} per head · {item.category}</span></li>)}
              </ul>
            </section>
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold text-foreground">Customisation</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{kit.customisationOptions.map((option) => <li key={option} className="rounded-lg border fine-rule px-3 py-2 text-sm text-text-soft">{option}</li>)}</ul>
              <h2 className="mt-5 font-display text-xl font-semibold text-foreground">Delivery</h2>
              <p className="mt-2 text-sm leading-6 text-text-soft">{kit.leadTimeBand}</p>
            </section>
          </div>
        </div>
        {guide && <p className="mt-8 text-sm leading-7 text-text-soft">Planning the order? <Link href={"/guides/" + guide.slug} className="font-semibold text-foreground underline underline-offset-4">{guide.title}</Link></p>}
        <RelatedCatalogue id={kit.slug} />
        <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Merchandise kits", path: "/kits" }, { name: kit.name, path: "/kits/" + kit.slug }])]} />
      </main>
    </WorkspaceShell>
  );
}
