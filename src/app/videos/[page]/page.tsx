import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideosView } from "@/components/CatalogViews";
import { CATALOG, PER_PAGE } from "@/lib/catalog";
import { buildKeywords, bilingualDesc, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { page: string };

export function generateStaticParams(): Params[] {
  const pages = Math.ceil(CATALOG.length / PER_PAGE);
  return Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { page } = await params;
  const current = Number(page) || 0;
  const pages = Math.ceil(CATALOG.length / PER_PAGE);
  if (current < 2 || current > pages) notFound();
  return {
    title: `All Videos – Page ${current} of ${pages} | हिंदी वेब सीरीज`,
    description: bilingualDesc(
      "Browse the complete DesiFlix catalog: 2,543 desi hot web series episodes and short films streaming free in HD.",
      "पूरी लाइब्रेरी ब्राउज़ करें — मुफ्त हिंदी वेब सीरीज HD में।"
    ),
    keywords: buildKeywords(["desi videos", "hindi web series"]),
    alternates: { canonical: `/videos/${current}`, ...hreflangAlternates(`/videos/${current}`) },
  };
}

export default async function VideosPageN({ params }: { params: Promise<Params> }) {
  const { page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <VideosView current={current} />;
}
