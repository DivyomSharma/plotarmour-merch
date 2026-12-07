import type { Metadata } from "next";

export const merchSiteUrl = "https://merch.plotarmour.in";
export const merchName = "PlotArmour Merch";

type PublicPage = {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
} & ({ published?: never } | { published: string });

export function publicMetadata({ path, title, description, image = "/opengraph-image", imageAlt, published }: PublicPage): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(published ? { type: "article" as const, publishedTime: published } : { type: "website" as const }),
      title,
      description,
      url: path,
      siteName: merchName,
      locale: "en_IN",
      images: [{ url: image, alt: imageAlt || title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, merchSiteUrl).href,
    })),
  };
}
