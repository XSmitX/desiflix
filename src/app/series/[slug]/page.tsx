import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeriesView } from "@/components/CatalogViews";
import { SERIES_NAMES, seriesSlug, seriesFromSlug, bySeries } from "@/lib/catalog";
import { bilingual, buildKeywords, bilingualDesc, hiName, SERIES_HI, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SERIES_NAMES.map((name) => ({ slug: seriesSlug(name) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const name = seriesFromSlug(slug);
  if (!name) notFound();
  const eps = bySeries(name);
  const hi = hiName(name, SERIES_HI);
  return {
    title: `${bilingual(name, SERIES_HI)} – All ${eps.length} Episodes Free in HD | हिंदी वेब सीरीज`,
    description: bilingualDesc(
      `Watch every ${name} episode free in HD on DesiFlix. ${eps.length} episodes across romance, drama and more. No signup required.`,
      `${hi} के सभी ${eps.length} एपिसोड मुफ्त HD में देखें — बिना रजिस्ट्रेशन।`
    ),
    keywords: buildKeywords([name, hi, `${name} episodes`, `${name} web series`, "hindi web series"]),
    alternates: { canonical: `/series/${slug}`, ...hreflangAlternates(`/series/${slug}`) },
  };
}

export default async function SeriesPage1({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  return (
    <>
      <SeriesView slug={slug} current={1} />
      <OtherSeries current={slug} />
    </>
  );
}

export function OtherSeries({ current }: { current: string }) {
  return (
    <div className="mx-auto flex max-w-7xl flex-wrap gap-2 border-t border-[var(--color-line)] px-4 pb-10 text-sm">
      <span className="text-white/40">Other series:</span>
      {SERIES_NAMES.filter((s) => seriesSlug(s) !== current).map((s) => (
        <Link key={s} href={`/series/${seriesSlug(s)}`} className="text-white/60 hover:text-white">
          {bilingual(s, SERIES_HI)}
        </Link>
      ))}
    </div>
  );
}
