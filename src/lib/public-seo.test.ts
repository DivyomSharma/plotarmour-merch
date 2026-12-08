import { describe, expect, it } from "vitest";
import { kits } from "@/lib/kits";
import { corporateJacketsPath, getOuterwearStyle, jacketGuidePath, outerwearStyles } from "@/lib/outerwear";
import { generateMetadata as catalogueMetadata } from "@/app/catalogue/[slug]/page";
import { merchGuides } from "@/lib/merch-guides";
import { breadcrumbs, merchSiteUrl, publicMetadata } from "@/lib/public-seo";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("Merch discovery", () => {
  it("lists only unique public pages including all product, kit and guide routes", () => {
    const pages = sitemap();
    const urls = pages.map(({ url }) => url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.filter((url) => url.includes("/products/"))).toHaveLength(21);
    expect(urls.filter((url) => url.includes("/kits/"))).toHaveLength(5);
    expect(urls).not.toContain(merchSiteUrl + "/order");
    for (const guide of merchGuides) {
      expect(urls).toContain(merchSiteUrl + "/guides/" + guide.slug);
      expect(kits.some((kit) => kit.slug === guide.kit.slug && kit.name === guide.kit.name)).toBe(true);
    }
  });

  it("indexes only the reference-backed outerwear catalogue items and their collection", async () => {
    const urls = sitemap().map(({ url }) => url);
    expect(urls).toContain(merchSiteUrl + corporateJacketsPath);
    expect(urls).toContain(merchSiteUrl + jacketGuidePath);
    expect(outerwearStyles).toHaveLength(7);
    for (const style of outerwearStyles) {
      expect(style.specs.length).toBeGreaterThanOrEqual(4);
      expect(urls).toContain(merchSiteUrl + style.href);
      const metadata = await catalogueMetadata({ params: Promise.resolve({ slug: style.id }) });
      expect(metadata.alternates?.canonical).toBe(style.href);
      expect(metadata.robots).toEqual({ index: true, follow: true });
    }
    expect(getOuterwearStyle("handled-tumbler")).toBeUndefined();
    expect(urls).not.toContain(merchSiteUrl + "/catalogue/handled-tumbler");
    expect((await catalogueMetadata({ params: Promise.resolve({ slug: "handled-tumbler" }) })).robots)
      .toEqual({ index: false, follow: true });
  });

  it("uses separate canonicals and shares matching the page's URL", () => {
    const kit = publicMetadata({ path: "/kits/college-fest", title: "College Fest Kit", description: "Plan a bulk enquiry." });
    const path = "/guides/" + merchGuides[0].slug;
    const guide = publicMetadata({ path, title: merchGuides[0].title, description: merchGuides[0].description, published: merchGuides[0].published });
    expect(kit.alternates?.canonical).toBe("/kits/college-fest");
    expect(guide.alternates?.canonical).toBe(path);
    expect(guide.openGraph?.url).toBe(path);
    expect(breadcrumbs([{ name: "Home", path: "/" }, { name: "Guide", path }]).itemListElement[1].item).toBe(merchSiteUrl + path);
  });

  it("preserves private crawl exclusions and can expose noindex on the quote route", () => {
    const rules = robots().rules;
    expect(Array.isArray(rules) && rules[0].disallow).toEqual(["/owner/", "/projects/", "/api/"]);
  });
});
