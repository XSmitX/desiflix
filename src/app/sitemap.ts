import type { MetadataRoute } from "next";
import { CATALOG, SERIES_NAMES, seriesSlug, CATEGORY_LIST, categorySlug, PER_PAGE } from "@/lib/catalog";
import { SITE_URL } from "@/lib/format";

// hreflang alternates on every URL: the same page serves both languages, so
// en-IN / hi-IN / x-default all point at the same absolute URL. This clusters
// the site as bilingual for Google without a separate /hi/ tree.
const alt = (u: string) => ({
  alternates: {
    languages: { "en-IN": u, "hi-IN": u, "x-default": u } as Record<string, string>,
  },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL();
  const now = new Date("2026-12-01T00:00:00Z");

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1, lastModified: now, ...alt(`${base}/`) },
    { url: `${base}/videos`, changeFrequency: "daily", priority: 0.9, lastModified: now, ...alt(`${base}/videos`) },
    { url: `${base}/categories`, changeFrequency: "weekly", priority: 0.6, lastModified: now, ...alt(`${base}/categories`) },
    { url: `${base}/series`, changeFrequency: "weekly", priority: 0.6, lastModified: now, ...alt(`${base}/series`) },
  ];

  const videoPages = CATALOG.map((v) => ({
    url: `${base}/video/${v.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: new Date(v.published),
    ...alt(`${base}/video/${v.slug}`),
  }));

  const seriesPages = SERIES_NAMES.flatMap((name) => {
    const n = CATALOG.filter((v) => v.series === name).length;
    const pages = Math.max(1, Math.ceil(n / PER_PAGE));
    return Array.from({ length: pages }, (_, i) => {
      const u = `${base}/series/${seriesSlug(name)}${i ? `/${i + 1}` : ""}`;
      return {
        url: u,
        changeFrequency: "weekly" as const,
        priority: 0.6,
        lastModified: now,
        ...alt(u),
      };
    });
  });

  const categoryPages = CATEGORY_LIST.flatMap((name) => {
    const n = CATALOG.filter((v) => v.categories.includes(name)).length;
    const pages = Math.max(1, Math.ceil(n / PER_PAGE));
    return Array.from({ length: pages }, (_, i) => {
      const u = `${base}/category/${categorySlug(name)}${i ? `/${i + 1}` : ""}`;
      return {
        url: u,
        changeFrequency: "weekly" as const,
        priority: 0.6,
        lastModified: now,
        ...alt(u),
      };
    });
  });

  return [...staticPages, ...videoPages, ...seriesPages, ...categoryPages];
}
