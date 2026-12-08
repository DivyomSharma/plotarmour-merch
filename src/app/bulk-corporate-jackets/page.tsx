import Image from "next/image";
import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { corporateJacketsPath, jacketGuidePath, outerwearStyles } from "@/lib/outerwear";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

const title = "Custom Corporate Jackets in Bulk";
const description = "Compare seven custom outerwear styles for Delhi NCR teams, staff uniforms and events. Choose a style, share your logo and get a bulk quote.";
export const metadata = publicMetadata({ path: corporateJacketsPath, title: `${title} | Delhi NCR`, description, image: outerwearStyles[1].image });

export default function CorporateJacketsPage() {
  return (
    <WorkspaceShell eyebrow="PlotArmour Merch · Delhi NCR" title={title} description={description}>
      <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: title, path: corporateJacketsPath }])]} />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 md:px-6">
        <section className="mb-9 rounded-3xl border fine-rule bg-surface p-6 sm:p-9" aria-labelledby="choose-jacket">
          <h2 id="choose-jacket" className="font-display text-3xl tracking-tight">Choose by how your team will wear it</h2>
          <p className="mt-3 max-w-3xl leading-7 text-text-soft">Start with a zip-pocket windcheater for an unpadded shell, a plush-lined jacket for a soft interior, or a quilted puffer when you want a padded outer layer. For a uniform that leaves arms free, compare the quilted vest. We confirm the selected fabric, fit, finish and logo method in the quote.</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/order?kit=Custom%20corporate%20jackets" className="inline-flex min-h-11 items-center text-accent-text underline underline-offset-4">Request a bulk jacket quote</Link>
            <Link href={jacketGuidePath} className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4">Read the jacket buying guide</Link>
          </div>
        </section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outerwearStyles.map((style) => (
            <li key={style.id} className="overflow-hidden rounded-3xl border fine-rule bg-surface">
              <Link href={style.href} className="group block">
                <div className="relative aspect-square bg-[#e7e2d8]">
                  <Image src={style.image} alt={`${style.name}, studio illustration`} fill sizes="(max-width: 639px) 95vw, (max-width: 1023px) 48vw, 32vw" className="object-contain" />
                </div>
                <div className="p-5 sm:p-6">
                  <h2 className="font-display text-2xl tracking-tight group-hover:underline">{style.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-text-soft">{style.detail}</p>
                </div>
              </Link>
              <div className="px-5 pb-5 sm:px-6">
                <Link href={`/order?kit=${encodeURIComponent(style.name)}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-accent-text underline underline-offset-4" aria-label={`Get a quote for ${style.name}`}>Get a quote</Link>
              </div>
            </li>
          ))}
        </ul>
        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-3xl tracking-tight">What to share for a quote</h2>
          <p className="mt-3 leading-7 text-text-soft">Send the jacket style, approximate quantity, size mix if known, artwork or logo placement, and the delivery pincode and required date. If you need sample approval or separate office deliveries, mention that in the brief. Lead time, size availability, minimums and branding options are confirmed per order.</p>
          <p className="mt-3 text-sm text-text-soft">The studio illustrations show construction and styling; the approved sample or written quote sets the final specification.</p>
        </section>
      </main>
    </WorkspaceShell>
  );
}
