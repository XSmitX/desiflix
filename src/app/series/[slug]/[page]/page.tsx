import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeriesView } from "@/components/CatalogViews";
import { SERIES_NAMES, seriesSlug, seriesFromSlug, bySeries } from "@/lib/catalog";
import { OtherSeries } from "@/app/series/[slug]/page";

const PER_PAGE = 60;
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
  return {
    title: `${name} – All ${eps.length} Episodes Free in HD – Page ${current}`,
    description: `Watch every ${name} episode free in HD on DesiFlix. ${eps.length} episodes. Page ${current} of ${pages}.`,
    alternates: { canonical: `/series/${slug}/${current}` },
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
