import Link from "next/link";
import { SERIES_NAMES, bySeries, seriesSlug } from "@/lib/catalog";

export const metadata = {
  title: "Series – Watch Complete Desi Web Series Free",
  description: "Every desi web series on DesiFlix: browse all series and binge complete episode lists free in HD.",
  alternates: { canonical: "/series" },
};

export default function SeriesIndex() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Series</h1>
      <p className="mt-1 text-sm text-white/55">All series • complete episode lists</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERIES_NAMES.map((s) => {
          const eps = bySeries(s);
          return (
            <Link key={s} href={`/series/${seriesSlug(s)}`} className="rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-5 transition hover:border-[var(--color-accent)]">
              <div className="text-lg font-bold">{s}</div>
              <div className="mt-1 text-sm text-white/55">{eps.length} episodes</div>
              <div className="mt-2 text-xs text-white/40">Latest: #{Math.max(...eps.map((e) => e.id))}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
