import type { Metadata } from "next";
import { Suspense } from "react";
import VideoCard from "@/components/VideoCard";
import { searchVideos } from "@/lib/catalog";
import { formatViews } from "@/lib/format";
import { bilingualDesc } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Search Desi Videos | हिंदी वीडियो खोजें",
  description: bilingualDesc(
    "Search 2,500+ desi short films, series episodes and stories by title, series, category or video ID.",
    "देसीफ्लिक्स पर 2,500+ वीडियो खोजें — शीर्षक, सीरीज या कैटेगरी से।"
  ),
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Search</h1>
      <p className="mt-1 text-sm text-white/55">Search by title, series, category or video number (e.g. 3934)</p>
      <form action="/search" className="mt-4 flex max-w-xl gap-2">
        <input
          type="search"
          name="q"
          placeholder="e.g. monsoon, Saheli, 3934…"
          className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          aria-label="Search videos"
        />
        <button className="rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-accent)]/85">Search</button>
      </form>
      <Suspense fallback={<p className="mt-8 text-sm text-white/50">Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q || "").trim();
  const results = query ? searchVideos(query).slice(0, 120) : [];

  return (
    <>
      {query && (
        <h2 className="mt-8 text-lg font-bold">
          {results.length.toLocaleString()} results for “{query}”
        </h2>
      )}
      {results.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {results.map((v) => (
            <VideoCard key={v.id} href={`/video/${v.slug}`} videoId={v.id} title={v.title} series={v.series} views={formatViews(v.views)} />
          ))}
        </div>
      )}
    </>
  );
}
