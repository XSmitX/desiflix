import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VideoCard from "@/components/VideoCard";
import VideoPlayer from "@/components/VideoPlayer";
import { getVideo, related, CATALOG, seriesSlug, seriesFromSlug, bySeries } from "@/lib/catalog";
import { formatViews, formatDate, formatBytes, SITE_URL } from "@/lib/format";
import { bilingual, buildKeywords, bilingualDesc, hiName, SERIES_HI, hreflangAlternates } from "@/lib/seo";

// Fully prerendered (generateStaticParams) with a synchronous catalog lookup,
// so we opt out of the instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CATALOG.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();
  const url = `${SITE_URL()}/video/${v.slug}`;
  const hiSeries = hiName(v.series, SERIES_HI);
  return {
    title: `Watch ${v.title} (${v.series}) Free HD Online | ${hiSeries} हिंदी वेब सीरीज`,
    description: bilingualDesc(
      `Stream ${v.title} from ${v.series} free in HD. ${v.categories.join(", ")} • ${formatViews(v.views)} views. DesiFlix – ${CATALOG.length.toLocaleString()}+ desi hot web series episodes free.`,
      `${hiSeries} की यह कहानी मुफ़्त HD में देखें — बिना रजिस्ट्रेशन, सीधा ब्राउज़र पर।`
    ),
    keywords: buildKeywords([v.title, v.series, hiSeries, ...v.categories, `${v.series} episodes`]),
    alternates: { canonical: `/video/${v.slug}`, ...hreflangAlternates(`/video/${v.slug}`) },
    openGraph: {
      title: `${v.title} — ${v.series} HD`,
      description: `${v.series} • ${v.categories.join(", ")} • HD streaming on DesiFlix`,
      url,
      type: "video.other",
      videos: { url: `${SITE_URL().replace("//www.", "//")}` },
    },
    other: {
      "og:video": `https://cdn.desitales2.com/${Math.floor(v.id / 1000) * 1000}/${v.id}/${v.id}.mp4`,
    },
  };
}

export default async function WatchPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();

  const src = `https://cdn.desitales2.com/${Math.floor(v.id / 1000) * 1000}/${v.id}/${v.id}.mp4`;
  const rel = related(v, 12);
  const seriesName = seriesFromSlug(seriesSlug(v.series))!;
  const inSeries = bySeries(v.series);
  const idx = inSeries.findIndex((x) => x.id === v.id);
  const prev = inSeries[idx - 1];
  const next = inSeries[idx + 1];
  const url = `${SITE_URL()}/video/${v.slug}`;

  const hiSeries = hiName(v.series, SERIES_HI);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    alternateName: `${hiSeries} — ${v.title}`,
    inLanguage: "hi-IN",
    description: bilingualDesc(
      `Stream ${v.title} from ${v.series} free in HD on DesiFlix. Categories: ${v.categories.join(", ")}.`,
      `${hiSeries} सीरीज का यह एपिसोड मुफ़्त HD में देखें।`
    ),
    keywords: [v.series, hiSeries, ...v.categories, "hindi web series"].join(", "),
    thumbnailUrl: [`${SITE_URL()}/opengraph-image`],
    uploadDate: v.published,
    contentUrl: src,
    embedUrl: url,
    genre: v.categories,
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: { "@type": "WatchAction" },
      userInteractionCount: v.views,
    },
    publisher: { "@type": "Organization", name: "DesiFlix", url: SITE_URL() },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL() },
      { "@type": "ListItem", position: 2, name: "Videos", item: `${SITE_URL()}/videos` },
      { "@type": "ListItem", position: 3, name: bilingual(v.series, SERIES_HI), item: `${SITE_URL()}/series/${seriesSlug(v.series)}` },
      { "@type": "ListItem", position: 4, name: v.title, item: url },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
        <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span>
        <Link href="/videos" className="hover:text-white">Videos</Link> <span aria-hidden>/</span>
        <Link href={`/series/${seriesSlug(v.series)}`} className="hover:text-white">{v.series}</Link> <span aria-hidden>/</span>
        <span className="text-white/80">{v.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <VideoPlayer src={src} videoId={v.id} />

          <h1 className="mt-4 text-xl font-extrabold md:text-2xl">{v.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/55">
            <span><strong className="text-white/85">{formatViews(v.views)}</strong> views</span>
            <span>{formatDate(v.published)}</span>
            <span>{formatBytes(v.bytes)}</span>
            <span className="rounded bg-[var(--color-panel2)] px-2 py-0.5 text-xs font-semibold text-[var(--color-accent2)]">HD 1080p</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {v.categories.map((c) => (
              <Link key={c} href={`/category/${c.toLowerCase()}`} className="rounded-full border border-[var(--color-line)] px-3 py-1 text-xs font-semibold text-white/70 hover:border-[var(--color-accent)] hover:text-white">
                {c}
              </Link>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-4 text-sm leading-relaxed text-white/65">
            <p>
              Watch <strong className="text-white/85">{v.title}</strong> online free in HD. Part of the{" "}
              <Link href={`/series/${seriesSlug(v.series)}`} className="text-[var(--color-accent)] hover:underline">{v.series}</Link>{" "}
              series ({inSeries.length} episodes), this {v.categories.join(" / ").toLowerCase()} title is one of{" "}
              {CATALOG.length.toLocaleString()}+ free desi videos streaming on DesiFlix — no signup, no download, straight in your browser.
            </p>
            <p className="mt-2">
              {hiSeries} सीरीज का यह एपिसोड <strong className="text-white/85">{v.title}</strong> देसीफ्लिक्स पर मुफ़्त HD में देखें — बिना रजिस्ट्रेशन, बिना डाउनलोड।
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-3">
            <span className="text-xs font-bold uppercase tracking-wide text-white/40">Related searches • संबंधित खोजें</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {buildKeywords([v.title, v.series, hiSeries, ...v.categories]).map((k) => (
                <Link
                  key={k}
                  href={`/search?q=${encodeURIComponent(k)}`}
                  className="rounded-full border border-[var(--color-line)] px-2.5 py-0.5 text-[11px] text-white/55 hover:border-[var(--color-accent)] hover:text-white"
                >
                  {k}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-3 text-sm">
            {prev ? (
              <Link href={`/video/${prev.slug}`} className="max-w-[45%] truncate text-white/70 hover:text-white" rel="prev">← {prev.title}</Link>
            ) : <span />}
            {next ? (
              <Link href={`/video/${next.slug}`} className="max-w-[45%] truncate text-right text-white/70 hover:text-white" rel="next">{next.title} →</Link>
            ) : <span />}
          </div>
        </div>

        <aside>
          <h2 className="mb-3 text-base font-bold">Up next in {v.series}</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            {rel.map((r) => (
              <VideoCard key={r.id} href={`/video/${r.slug}`} videoId={r.id} title={r.title} series={r.series} views={formatViews(r.views)} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
