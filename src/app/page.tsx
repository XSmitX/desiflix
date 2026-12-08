import Link from "next/link";
import type { Metadata } from "next";
import VideoCard from "@/components/VideoCard";
import { CATALOG, byCategory, seriesSlug, categorySlug, SERIES_NAMES, CATEGORY_LIST } from "@/lib/catalog";
import { formatViews, formatDate, SITE_URL } from "@/lib/format";

export const metadata: Metadata = {
  title: "DesiFlix – Watch 2,500+ Desi Short Films & Web Series Free in HD",
  description:
    "Stream the full DesiFlix library free: 2,543 desi short films and episodes across romance, drama, thriller and more. HD playback, no signup, updated weekly.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const trend = [...CATALOG].sort((a, b) => b.views - a.views).slice(0, 12);
  const fresh = [...CATALOG].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 12);
  const hero = trend[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DesiFlix",
    url: SITE_URL(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL()}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-panel)]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-[1.2fr_1fr] md:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]">Featured today</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight md:text-5xl">{hero.title}</h1>
            <p className="mt-3 max-w-xl text-sm text-white/60 md:text-base">
              {hero.series} • {formatViews(hero.views)} views • {formatDate(hero.published)} — Stream {CATALOG.length.toLocaleString()}+
              desi short films and episodes in HD, free, no signup.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/video/${hero.slug}`} className="rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-accent)]/85">
                ▶ Watch now
              </Link>
              <Link href="/videos" className="rounded-lg border border-[var(--color-line)] px-5 py-2.5 text-sm font-semibold text-white/80 hover:border-white/40">
                Browse all {CATALOG.length.toLocaleString()} videos
              </Link>
            </div>
          </div>
          <Link href={`/video/${hero.slug}`} prefetch={false} className="poster-fade relative block aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/15 text-2xl backdrop-blur">▶</span>
            </div>
            <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs font-bold">#{hero.id} • Trending #1</span>
          </Link>
        </div>
      </section>

      {/* Trending */}
      <Section title="🔥 Trending now" href="/videos" more="See all">
        <Grid items={trend} />
      </Section>

      {/* Newly added */}
      <Section title="🆕 Newly added" href="/newest" more="See all">
        <Grid items={fresh} />
      </Section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-xl font-bold">Browse by category</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORY_LIST.map((c) => (
            <Link key={c} href={`/category/${categorySlug(c)}`} className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2 text-sm font-semibold text-white/80 hover:border-[var(--color-accent)] hover:text-white">
              {c} <span className="text-white/40">{byCategory(c).length}</span>
            </Link>
          ))}
        </div>
        <h2 className="mt-8 text-xl font-bold">Popular series</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SERIES_NAMES.map((s) => (
            <Link key={s} href={`/series/${seriesSlug(s)}`} className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel2)] px-4 py-2 text-sm text-white/75 hover:border-[var(--color-accent2)] hover:text-white">
              {s}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Section({ title, href, more, children }: { title: string; href: string; more: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">{title}</h2>
        <Link href={href} className="text-sm font-semibold text-[var(--color-accent)] hover:underline">{more} →</Link>
      </div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: typeof CATALOG }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {items.map((v, i) => (
        <VideoCard
          key={v.id}
          href={`/video/${v.slug}`}
          videoId={v.id}
          title={v.title}
          series={v.series}
          views={formatViews(v.views)}
        />
      ))}
    </div>
  );
}
