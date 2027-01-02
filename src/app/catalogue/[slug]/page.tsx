import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogueProductGallery } from "@/components/catalogue-product-gallery";
import { getCatalogueGallery } from "@/lib/catalogue-photos";
import { ProductActions, RelatedCatalogue } from "@/components/catalogue-product-actions";
import { ShareLink } from "@/components/share-link";
import { buildWhatsAppLink } from "@/lib/contact";
import { WorkspaceShell } from "@/components/workspace-shell";
import { getPromotionalDetails } from "@/lib/promotional-range";
import { catalogueEntries } from "@/lib/merch-range";
import { corporateJacketsPath, getOuterwearStyle, jacketGuidePath } from "@/lib/outerwear";
import { StructuredData } from "@/components/structured-data";
import { breadcrumbs, merchSiteUrl, publicMetadata } from "@/lib/public-seo";

type Props = { params: Promise<{ slug: string }> };
const range = catalogueEntries.filter((entry) => entry.madeToQuote);
export const dynamicParams = false;

export function generateStaticParams() {
  return range.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = range.find(({ id }) => id === slug);
  if (!product) return {};
  return {
    ...publicMetadata({ path: `/catalogue/${product.id}`, title: product.name, description: product.detail, image: product.image ? getCatalogueGallery({ slug: product.id, name: product.name, image: product.image })[0]?.src : undefined }),
    robots: { index: Boolean(getOuterwearStyle(slug)), follow: true },
  };
}

const orderDetails: Record<string, string> = {
  "Tops, polos & caps": "Share the size split, preferred fit, base colour, and where the design should go.",
  "Hoodies, jackets & bottoms": "Share the size split, preferred fit or warmth, base colour, and branding placement.",
  "Bags & travel": "Share what the bag should carry, any size or compartment needs, and where the logo should sit.",
  "Bottles, mugs & tumblers": "Share your preferred capacity, lid style, and any logo or individual names.",
  "Stationery & desk": "Share your preferred size or finish, where the logo should sit, and whether to pack items individually.",
  "Tech accessories": "Tell us the device type, connector or capacity you need. Model, branding and warranty are checked before quoting.",
  "Event & print essentials": "Share the event date, artwork, quantity, and whether each name or design should differ.",
  Packaging: "Share the dimensions and weight of what goes inside, preferred finish, and whether you need inserts.",
  "Gift sets & home": "Share who the gifts are for, the items you want to include, and whether they need individual names or delivery splits.",
};

export default async function CatalogueOptionPage({ params }: Props) {
  const { slug } = await params;
  const product = range.find(({ id }) => id === slug);
  if (!product?.image) notFound();
  const style = getOuterwearStyle(slug);
  const promo = getPromotionalDetails(slug);


  const gallery = getCatalogueGallery({ slug: product.id, name: product.name, image: product.image });
  const quoteHref = "/order?kit=" + encodeURIComponent(product.name);
  const whatsappHref = buildWhatsAppLink("Hi PlotArmour Merch, I would like a quote for " + product.name + ". " + merchSiteUrl + "/catalogue/" + product.id);
  return (
    <WorkspaceShell eyebrow={product.group} title={product.name} description={product.detail} compact>
      <main className="mx-auto max-w-7xl px-4 pb-32 pt-4 md:px-6 lg:pb-12">
        <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Catalogue", path: "/catalogue" }, { name: product.name, path: "/catalogue/" + product.id }])]} />
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link href="/catalogue" className="inline-flex min-h-11 items-center text-sm font-semibold text-text-soft underline underline-offset-4">← Back to catalogue</Link>
          <ShareLink title={product.name + " | PlotArmour Merch"} />
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <CatalogueProductGallery images={gallery} label={"Images of " + product.name} />
          <div className="min-w-0 space-y-5">
            <section className="rounded-xl border fine-rule bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">Customise for your team</p>
              <p className="mt-2 text-sm leading-6 text-text-soft">Available variants, branding, minimum quantity and price are confirmed with your quote.</p>
              <ProductActions quoteHref={quoteHref} whatsappHref={whatsappHref} />
            </section>
            {style && <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">At a glance</h2>
              <p className="mt-2 text-sm leading-6 text-text-soft">{style.use}</p>
              <dl className="mt-4 divide-y fine-rule text-sm">
                {style.specs.map(([label, value]) => <div key={label} className="grid gap-2 py-3 sm:grid-cols-[2fr_3fr]"><dt className="font-semibold">{label}</dt><dd className="text-text-soft">{value}</dd></div>)}
              </dl>
              <p className="mt-2 text-xs leading-5 text-text-soft">Exact fabric, GSM, size chart, colour and decoration confirmed before ordering.</p>
            </section>}
            {promo && <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">Product options</h2>
              <dl className="mt-3 divide-y fine-rule text-sm">
                {promo.specs.map(([label, value]) => <div key={label} className="grid gap-2 py-3 sm:grid-cols-[2fr_3fr]"><dt className="font-semibold">{label}</dt><dd className="text-text-soft">{value}</dd></div>)}
              </dl>
              <p className="mt-2 text-xs leading-5 text-text-soft">Specifications are options to discuss, not a stock or delivery promise. Confirm your selection and request a current sample with the quote.</p>
            </section>}
            <section className="border-t fine-rule pt-5">
              <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">What to send for a quote</h2>
              <p className="mt-3 text-sm leading-6 text-text-soft">{promo?.ask ?? style?.ask ?? orderDetails[product.group]}</p>
              <p className="mt-3 text-sm leading-6 text-text-soft">Add your quantity, delivery pincode and preferred date. We will confirm options, minimum quantity, branding and delivery timing before you commit.</p>
              {style && <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold"><Link href={corporateJacketsPath} className="underline underline-offset-4">Compare corporate jackets</Link><Link href={jacketGuidePath} className="underline underline-offset-4">Read the jacket buying guide</Link></div>}
            </section>
          </div>
        </div>
        <RelatedCatalogue id={product.id} />
      </main>
    </WorkspaceShell>
  );
}
