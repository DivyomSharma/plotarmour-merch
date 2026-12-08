import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { corporateJacketsPath, jacketGuidePath, outerwearStyles } from "@/lib/outerwear";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

const title = "Windcheater, Lined Jacket or Puffer? A Bulk Buying Guide";
const description = "Compare shell, lined and quilted corporate jackets, choose branding placement, and prepare a bulk order brief with quantities, sizes and delivery dates.";
export const metadata = publicMetadata({ path: jacketGuidePath, title, description, image: outerwearStyles[1].image });

const sections = [
  ["Start with what staff wear underneath", "For an indoor handover or a venue crew, start with an unpadded zip shell if you only need a simple outer layer. For a soft inside, ask for a lining sample and specify body-only versus body and sleeves. For a padded look, compare puffer quilting and ask for the construction in writing. A sleeveless gilet lets staff keep their arms free."],
  ["Check any performance requirement separately", "Do not infer waterproofing, wind resistance, thermal ratings or protective compliance from a photo. If the team works outside in rain or has a mandated workwear specification, send the actual requirement and ask for the test or product documentation before you approve an order."],
  ["Choose placement before approving artwork", "A small chest logo works on many cuts, but ask where seams, zips and quilt lines land. A large back mark needs an uninterrupted area and a suitable application for the shell. Compare decoration options on the selected fabric instead of assuming the same method works on every style."],
  ["Collect sizes and build in an approval date", "Use the chart for the quoted jacket, allowing for shirts or thicker layers underneath. Provide city and pincode, the day boxes must arrive, the expected size split and one person who can approve artwork. Ask when a sample can be reviewed and whether production timing depends on that approval."],
] as const;

export default function BulkJacketGuide() {
  return (
    <WorkspaceShell eyebrow="PlotArmour Merch · Buying guide" title={title} description={description}>
      <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Buying guides", path: "/guides" }, { name: title, path: jacketGuidePath }])]} />
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-8 md:px-6">
        <Link href={corporateJacketsPath} className="inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4">Compare the seven jacket styles</Link>
        {sections.map(([heading, copy]) => <section key={heading} className="mt-8">
          <h2 className="font-display text-2xl tracking-tight">{heading}</h2>
          <p className="mt-3 leading-7 text-text-soft">{copy}</p>
        </section>)}
        <Link href="/order?kit=Custom%20corporate%20jackets" className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4">Request a bulk jacket quote</Link>
      </main>
    </WorkspaceShell>
  );
}
