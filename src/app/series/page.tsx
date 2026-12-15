import type { Metadata } from "next";
import Link from "next/link";
import { SERIES_NAMES, bySeries, seriesSlug } from "@/lib/catalog";
import { bilingual, buildKeywords, bilingualDesc, SERIES_HI, hreflangAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Desi Web Series – All Hindi Web Series Free in HD | हिंदी वेब सीरीज",
  description: bilingualDesc(
    "Every desi web series on DesiFlix: browse all series and binge complete episode lists free in HD.",
    "देसीफ्लिक्स पर सभी हिंदी वेब सीरीज — पूरी एपिसोड लिस्ट मुफ्त HD में देखें।"
  ),
  keywords: buildKeywords(["desi web series", "hindi web series", "हिंदी वेब सीरीज"]),
  alternates: { canonical: "/series", ...hreflangAlternates("/series") },
};

export default function SeriesIndex() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Series — हिंदी वेब सीरीज</h1>
      <p className="mt-1 text-sm text-white/55">All series • complete episode lists • सभी सीरीज मुफ्त HD में</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERIES_NAMES.map((s) => {
          const eps = bySeries(s);
          return (
            <Link key={s} href={`/series/${seriesSlug(s)}`} className="rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-5 transition hover:border-[var(--color-accent)]">
              <div className="text-lg font-bold">{bilingual(s, SERIES_HI)}</div>
              <div className="mt-1 text-sm text-white/55">{eps.length} episodes</div>
              <div className="mt-2 text-xs text-white/40">Latest: #{Math.max(...eps.map((e) => e.id))}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
