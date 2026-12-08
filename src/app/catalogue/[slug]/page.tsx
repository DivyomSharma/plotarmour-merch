import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MagneticButton } from "@/components/magnetic-button";
import { ProductGallery } from "@/components/product-gallery";
import { getProductGallery } from "@/lib/product-gallery";
import { WorkspaceShell } from "@/components/workspace-shell";
import { catalogueEntries } from "@/lib/merch-range";
import { corporateJacketsPath, getOuterwearStyle, jacketGuidePath } from "@/lib/outerwear";
import { StructuredData } from "@/components/structured-data";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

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
    ...publicMetadata({ path: `/catalogue/${product.id}`, title: product.name, description: product.detail, image: product.image }),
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


  return (
    <WorkspaceShell eyebrow={product.group} title={product.name} description={product.detail}>
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-7 md:px-6">
        {style && <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Corporate jackets", path: corporateJacketsPath }, { name: style.name, path: style.href }])]} />}
        <Link href={style ? corporateJacketsPath : "/catalogue"} className="inline-flex min-h-11 items-center text-sm font-semibold text-text-soft underline underline-offset-4">{style ? "Compare all corporate jackets" : "Back to full catalogue"}</Link>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <ProductGallery
            images={getProductGallery({ slug: product.id, name: product.name, image: product.image })}
            label={`Images of ${product.name}`}
            priority
          />
          <section className="rounded-3xl border fine-rule bg-surface p-6 md:p-8">
            {style && <div className="mb-7 border-b fine-rule pb-6">
              <h2 className="font-display text-2xl tracking-tight text-foreground">At a glance</h2>
              <p className="mt-3 text-sm leading-6 text-text-soft">{style.use}</p>
              <dl className="mt-4 divide-y fine-rule text-sm">
                {style.specs.map(([label, value]) => <div key={label} className="grid gap-1 py-3 sm:grid-cols-[2fr_3fr] sm:gap-3">
                  <dt className="font-semibold">{label}</dt><dd className="text-text-soft">{value}</dd>
                </div>)}
              </dl>
              <p className="mt-2 text-sm leading-6 text-text-soft">Exact fabric, GSM, size chart, colour options and decoration are confirmed on the selected variant before ordering.</p>
            </div>}
            <h2 className="font-display text-2xl tracking-tight text-foreground">What to send for a quote</h2>
            <p className="mt-3 text-sm leading-6 text-text-soft">{style?.ask ?? orderDetails[product.group]}</p>
            <p className="mt-3 text-sm leading-6 text-text-soft">Add your quantity, delivery pincode and date. We’ll confirm available options, minimum quantity, branding and delivery timing before you commit.</p>
            <div className="mt-6"><MagneticButton href={`/order?kit=${encodeURIComponent(product.name)}`}>Get a quote</MagneticButton></div>
            {style && <Link href={jacketGuidePath} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-text-soft underline underline-offset-4">Read the jacket buying guide</Link>}
          </section>
        </div>
      </main>
    </WorkspaceShell>
  );
}
