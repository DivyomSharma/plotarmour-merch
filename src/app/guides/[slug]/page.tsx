import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { WorkspaceShell } from "@/components/workspace-shell";
import { getMerchGuide, merchGuides } from "@/lib/merch-guides";
import { breadcrumbs, merchName, merchSiteUrl, publicMetadata } from "@/lib/public-seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return merchGuides.map(({ slug }) => ({ slug }));
}

type GuidePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: GuidePageProps) {
  const guide = getMerchGuide((await params).slug);
  if (!guide) return {};
  return publicMetadata({
    path: `/guides/${guide.slug}`, title: guide.title, description: guide.description,
    image: guide.image, imageAlt: guide.imageAlt, published: guide.published,
  });
}

export default async function MerchGuidePage({ params }: GuidePageProps) {
  const guide = getMerchGuide((await params).slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const url = new URL(path, merchSiteUrl).href;
  const quoteHref = `/order?kit=${encodeURIComponent(guide.kit.name)}`;
  return (
    <WorkspaceShell eyebrow="Buying guide" title={guide.title} description={guide.description}>
      <main className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-text-soft">
            <Link href="/guides" className="underline underline-offset-4">Buying guides</Link>
            {" · "}{merchName}{" · "}<time dateTime={guide.published}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(guide.published))}</time>
          </p>
          <div className="mt-6 rounded-[24px] border fine-rule bg-surface p-5 md:p-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-text">Start here</p>
            <p className="mt-3 text-lg leading-8 text-foreground">{guide.takeaway}</p>
          </div>
          <div className="relative mt-8 aspect-video overflow-hidden rounded-[24px]">
            <Image src={guide.image} alt={guide.imageAlt} fill sizes="(max-width: 800px) 95vw, 760px" className="object-cover" />
          </div>
          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-7 text-text-soft">{paragraph}</p>)}
              {section.points && <ul className="mt-3 list-disc space-y-1 pl-6 text-text-soft">
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>}
            </section>
          ))}
          <section className="surface-card mt-10 rounded-[24px] p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">What to send for a quote</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-text-soft">
              {guide.brief.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-5">
              <Link href={quoteHref} className="font-semibold text-foreground underline underline-offset-4">Request a bulk quote</Link>
              <Link href={`/kits/${guide.kit.slug}`} className="text-text-soft underline underline-offset-4">See the {guide.kit.name}</Link>
            </div>
          </section>
        </article>
        <StructuredData nodes={[
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Buying guides", path: "/guides" }, { name: guide.title, path }]),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: url,
            headline: guide.title,
            description: guide.description,
            image: [new URL(guide.image, merchSiteUrl).href],
            datePublished: guide.published,
            author: { "@type": "Organization", "@id": `${merchSiteUrl}/#organization`, name: merchName, url: merchSiteUrl },
            publisher: { "@type": "Organization", "@id": `${merchSiteUrl}/#organization`, name: merchName, url: merchSiteUrl },
            inLanguage: "en-IN",
          },
        ]} />
      </main>
    </WorkspaceShell>
  );
}
