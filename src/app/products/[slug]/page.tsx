import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/workspace-shell";
import { breadcrumbs, merchSiteUrl, publicMetadata } from "@/lib/public-seo";
import { StructuredData } from "@/components/structured-data";
import { buildWhatsAppLink } from "@/lib/contact";
import { catalogProducts } from "@/lib/product-catalog";
import { CatalogueProductGallery } from "@/components/catalogue-product-gallery";
import { getCatalogueGallery } from "@/lib/catalogue-photos";
import { ProductActions, RelatedCatalogue } from "@/components/catalogue-product-actions";
import { ShareLink } from "@/components/share-link";

export const dynamicParams = false;

function getProductBySlug(slug: string) {
  return catalogProducts.find((product) => product.slug === slug);
}

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) return {};

  const path = `/products/${product.slug}`;
  return publicMetadata({ path, title: product.name, description: product.description, image: `${path}/opengraph-image` });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();
  const gallery = getCatalogueGallery(product);

  const productJsonLd = {
    "@type": "Product",
    url: `${merchSiteUrl}/products/${product.slug}`,
    sku: product.code,
    name: product.name,
    description: product.description,
    image: new URL(product.image, merchSiteUrl).href,
    material: product.material,
    category: product.category,
  };
  const quoteHref = `/order?kit=${encodeURIComponent(product.name)}`;
  const whatsappHref = buildWhatsAppLink(
    `Hi PlotArmour Merch, I would like a quote for ${product.name}. ${merchSiteUrl}/products/${product.slug}`,
  );

  return (
    <WorkspaceShell eyebrow={product.category + " · " + product.code} title={product.name} description={product.description} compact>
      <main className="mx-auto max-w-7xl px-4 pb-32 pt-4 md:px-6 lg:pb-12">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link href="/catalogue" className="inline-flex min-h-11 items-center text-sm font-semibold text-text-soft underline underline-offset-4">← Back to catalogue</Link>
          <ShareLink title={product.name + " | PlotArmour Merch"} />
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <CatalogueProductGallery images={gallery} label={"Images of " + product.name} />
          <div className="min-w-0 space-y-5">
            <div className="rounded-xl border fine-rule bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">Customise for your team</p>
              <p className="mt-2 text-sm text-text-soft">Minimum order: 10 pieces. Price depends on quantity and branding.</p>
              <ProductActions quoteHref={quoteHref} whatsappHref={whatsappHref} />
            </div>
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold text-foreground">Product specifications</h2>
              <dl className="mt-3 divide-y fine-rule text-sm">
                {[
                  ["Fabric weight", product.gsm + " GSM"],
                  ["Material", product.material],
                  ["Size range", product.sizes.join(", ")],
                  ["Colour options", product.colorsCount + " colours"],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] gap-3 py-3">
                    <dt className="font-semibold text-foreground">{label}</dt><dd className="text-text-soft">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-5 text-text-soft">Confirm size chart and selected shade with the final quote.</p>
            </section>
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold text-foreground">Colour options</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((color) => <li key={color} className="rounded-md border fine-rule px-3 py-2 text-sm text-foreground">{color}</li>)}
              </ul>
              <h2 className="mt-5 font-display text-xl font-semibold text-foreground">Sizes</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => <li key={size} className="min-w-11 rounded-md border fine-rule px-3 py-2 text-center text-sm text-foreground">{size}</li>)}
              </ul>
            </section>
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold text-foreground">How to quote</h2>
              <p className="mt-2 text-sm leading-6 text-text-soft">Share your quantity (10–100, 100–500 or 500+ pieces), colour and size split, branding artwork, delivery pincode and date. We confirm decoration options, price and production details before you commit.</p>
            </section>
          </div>
        </div>
        <RelatedCatalogue id={product.slug} />
      </main>
      <StructuredData nodes={[
        productJsonLd,
        breadcrumbs([{ name: "Home", path: "/" }, { name: product.name, path: `/products/${product.slug}` }]),
      ]} />
    </WorkspaceShell>
  );
}
