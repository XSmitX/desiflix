import type { MetadataRoute } from "next";
import { CATALOG, SERIES_NAMES, seriesSlug, CATEGORY_LIST, categorySlug } from "@/lib/catalog";
import { SITE_URL } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL();
  const now = new Date("2026-12-01T00:00:00Z");

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1, lastModified: now },
    { url: `${base}/videos`, changeFrequency: "daily", priority: 0.9, lastModified: now },
    { url: `${base}/categories`, changeFrequency: "weekly", priority: 0.6, lastModified: now },
    { url: `${base}/series`, changeFrequency: "weekly", priority: 0.6, lastModified: now },
  ];

  const videoPages = CATALOG.map((v) => ({
    url: `${base}/video/${v.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: new Date(v.published),
  }));

  const seriesPages = SERIES_NAMES.flatMap((name) => {
    const n = CATALOG.filter((v) => v.series === name).length;
    const pages = Math.max(1, Math.ceil(n / 60));
    return Array.from({ length: pages }, (_, i) => ({
      url: `${base}/series/${seriesSlug(name)}${i ? `/${i + 1}` : ""}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
      lastModified: now,
    }));
  });

  const categoryPages = CATEGORY_LIST.flatMap((name) => {
    const n = CATALOG.filter((v) => v.categories.includes(name)).length;
    const pages = Math.max(1, Math.ceil(n / 60));
    return Array.from({ length: pages }, (_, i) => ({
      url: `${base}/category/${categorySlug(name)}${i ? `/${i + 1}` : ""}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
      lastModified: now,
    }));
  });

  return [...staticPages, ...videoPages, ...seriesPages, ...categoryPages];
}
