import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MagneticButton } from "@/components/magnetic-button";
import { ProductGallery } from "@/components/product-gallery";
import { getProductGallery } from "@/lib/product-gallery";
import { WorkspaceShell } from "@/components/workspace-shell";
import { getKitBySlug, kits } from "@/lib/kits";
import { merchGuides } from "@/lib/merch-guides";
import { breadcrumbs, publicMetadata } from "@/lib/public-seo";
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
  return publicMetadata({ path: `/kits/${kit.slug}`, title: kit.name, description: kit.summary, image: kit.coverImage });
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

  return (
    <WorkspaceShell
      eyebrow="Curated merchandise kit"
      title={kit.name}
      description={kit.summary}
      titleClassName="leading-[0.98] tracking-[-0.06em]"
    >
      <main className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section
            className="overflow-hidden rounded-[30px] border fine-rule bg-surface"
            aria-label={`${kit.name} overview`}
          >
            <ProductGallery
              images={getProductGallery({ slug: kit.slug, name: kit.name, image: kit.coverImage })}
              label={`Images of ${kit.name}`}
              priority
              embedded
            />
            <div className="p-5 md:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
                For {kit.audience}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.05em] text-foreground">
                What is inside
              </h2>
              <ul className="mt-5 divide-y fine-rule">
                {kit.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-foreground">{item.name}</span>
                    <span className="shrink-0 text-text-soft">
                      {item.quantityPerHead} per head · {item.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <div className="space-y-6">
            <section className="surface-card rounded-[30px] p-5 md:p-7">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.05em] text-foreground">
                Customisation
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {kit.customisationOptions.map((option) => (
                  <li
                    key={option}
                    className="rounded-full border border-[color:var(--border)] px-3 py-2 text-sm text-text-soft"
                  >
                    {option}
                  </li>
                ))}
              </ul>
              <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.05em] text-foreground">
                Lead-time band
              </h2>
              <p className="mt-3 text-sm leading-6 text-text-soft">
                {kit.leadTimeBand}
              </p>
            </section>
            <section className="surface-card rounded-[30px] p-5 md:p-7">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.05em] text-foreground">
                Request a kit quote
              </h2>
              <p className="mt-3 text-sm leading-6 text-text-soft">
                Share your headcount, branding and delivery date. We can tailor the contents to your brief.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton href={`/order?kit=${encodeURIComponent(kit.name)}`}>
                  Get a quote
                </MagneticButton>
                <a
                  href={buildWhatsAppLink(`Hi PlotArmour Merch, I would like a quote for the ${kit.name}.`)}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--border-strong)] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:bg-accent/8"
                >
                  WhatsApp us
                </a>
              </div>
            </section>
          </div>
        </div>
        {guide && (
          <p className="mt-8 text-sm leading-7 text-text-soft">
            Planning the order? <Link href={`/guides/${guide.slug}`} className="font-semibold text-foreground underline underline-offset-4">{guide.title}</Link>
          </p>
        )}
        <StructuredData nodes={[breadcrumbs([
          { name: "Home", path: "/" }, { name: "Merchandise kits", path: "/kits" },
          { name: kit.name, path: `/kits/${kit.slug}` },
        ])]} />
        <Link
          href="/kits"
          className="mt-10 inline-flex text-sm font-semibold text-foreground underline decoration-[color:var(--border-strong)] underline-offset-4"
        >
          View all kits
        </Link>
      </main>
    </WorkspaceShell>
  );
}
