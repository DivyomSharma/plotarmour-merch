import Link from "next/link";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { jacketGuidePath } from "@/lib/outerwear";
import { merchGuides } from "@/lib/merch-guides";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";

const title = "Bulk Merchandise Buying Guides";
const description = "Practical planning guides for college fest merchandise, employee welcome kits, branding approvals and bulk quote requests.";
export const metadata = publicMetadata({ path: "/guides", title, description });

export default function MerchGuidesPage() {
  return (
    <WorkspaceShell eyebrow="PlotArmour Merch" title={title} description={description}>
      <main className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="surface-card rounded-[28px] p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight"><Link href={jacketGuidePath} className="underline underline-offset-4">Windcheater, Lined Jacket or Puffer?</Link></h2>
            <p className="mt-4 text-sm leading-7 text-text-soft">Compare jacket construction, logo placement, size mixes and quote requirements before ordering for a team.</p>
          </article>
          {merchGuides.map((guide) => (
            <article key={guide.slug} className="surface-card rounded-[28px] p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                <Link href={`/guides/${guide.slug}`} className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-4 text-sm leading-7 text-text-soft">{guide.description}</p>
            </article>
          ))}
        </div>
        <StructuredData nodes={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Buying guides", path: "/guides" }])]} />
      </main>
    </WorkspaceShell>
  );
}
