import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeriesView } from "@/components/CatalogViews";
import { SERIES_NAMES, seriesSlug, seriesFromSlug, bySeries, PER_PAGE } from "@/lib/catalog";
import { OtherSeries } from "@/app/series/[slug]/page";
import { bilingual, buildKeywords, bilingualDesc, hiName, SERIES_HI, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { slug: string; page: string };

export function generateStaticParams(): Params[] {
  return SERIES_NAMES.flatMap((name) => {
    const pages = Math.max(1, Math.ceil(bySeries(name).length / PER_PAGE));
    return Array.from({ length: pages - 1 }, (_, i) => ({ slug: seriesSlug(name), page: String(i + 2) }));
  });
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, page } = await params;
  const name = seriesFromSlug(slug);
  if (!name) notFound();
  const eps = bySeries(name);
  const current = Number(page) || 0;
  const pages = Math.max(1, Math.ceil(eps.length / PER_PAGE));
  if (current < 2 || current > pages) notFound();
  const hi = hiName(name, SERIES_HI);
  return {
    title: `${bilingual(name, SERIES_HI)} – All ${eps.length} Episodes Free in HD – Page ${current} | हिंदी वेब सीरीज`,
    description: bilingualDesc(
      `Watch every ${name} episode free in HD on DesiFlix. ${eps.length} episodes. Page ${current} of ${pages}.`,
      `${hi} के एपिसोड — पेज ${current}, मुफ्त HD में देखें।`
    ),
    keywords: buildKeywords([name, hi, `${name} episodes`, "hindi web series"]),
    alternates: { canonical: `/series/${slug}/${current}`, ...hreflangAlternates(`/series/${slug}/${current}`) },
  };
}

export default async function SeriesPageN({ params }: { params: Promise<Params> }) {
  const { slug, page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return (
    <>
      <SeriesView slug={slug} current={current} />
      <OtherSeries current={slug} />
    </>
  );
}
