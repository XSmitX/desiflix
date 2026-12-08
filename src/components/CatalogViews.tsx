import { notFound } from "next/navigation";
import VideoCard from "@/components/VideoCard";
import Pagination from "@/components/Pagination";
import { CATALOG, paginate, newest, bySeries, byCategory, seriesFromSlug, categoryFromSlug } from "@/lib/catalog";
import { formatViews } from "@/lib/format";

const PER_PAGE = 60;

export function VideosView({ current }: { current: number }) {
  const sorted = [...CATALOG].sort((a, b) => b.views - a.views);
  const { items, pages, total } = paginate(sorted, current, PER_PAGE);
  if (current < 1 || current > pages) notFound();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">All videos</h1>
      <p className="mt-1 text-sm text-white/55">{total.toLocaleString()} videos • sorted by views • page {current} of {pages}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {items.map((v, i) => (
          <VideoCard key={v.id} href={`/video/${v.slug}`} videoId={v.id} title={v.title} series={v.series} views={formatViews(v.views)} />
        ))}
      </div>
      <Pagination basePath="/videos" page={current} pages={pages} />
    </div>
  );
}

export function NewestView({ current }: { current: number }) {
  const sorted = newest(CATALOG.length);
  const { items, pages, total } = paginate(sorted, current, PER_PAGE);
  if (current < 1 || current > pages) notFound();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Newest videos</h1>
      <p className="mt-1 text-sm text-white/55">{total.toLocaleString()} videos • newest first • page {current} of {pages}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {items.map((v) => (
          <VideoCard key={v.id} href={`/video/${v.slug}`} videoId={v.id} title={v.title} series={v.series} views={formatViews(v.views)} />
        ))}
      </div>
      <Pagination basePath="/newest" page={current} pages={pages} />
    </div>
  );
}

export function SeriesView({ slug, current }: { slug: string; current: number }) {
  const name = seriesFromSlug(slug);
  if (!name) notFound();
  const eps = bySeries(name).sort((a, b) => a.id - b.id);
  const pages = Math.max(1, Math.ceil(eps.length / PER_PAGE));
  if (current < 1 || current > pages) notFound();
  const items = eps.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">{name}</h1>
      <p className="mt-1 text-sm text-white/55">{eps.length} episodes • free HD streaming • page {current} of {pages}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {items.map((v) => (
          <VideoCard key={v.id} href={`/video/${v.slug}`} videoId={v.id} title={v.title} series={v.series} views={formatViews(v.views)} />
        ))}
      </div>
      <Pagination basePath={`/series/${slug}`} page={current} pages={pages} />
    </div>
  );
}

export function CategoryView({ slug, current }: { slug: string; current: number }) {
  const name = categoryFromSlug(slug);
  if (!name) notFound();
  const items0 = byCategory(name).sort((a, b) => b.views - a.views);
  const pages = Math.max(1, Math.ceil(items0.length / PER_PAGE));
  if (current < 1 || current > pages) notFound();
  const items = items0.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">{name} videos</h1>
      <p className="mt-1 text-sm text-white/55">{items0.length.toLocaleString()} videos • sorted by views • page {current} of {pages}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {items.map((v) => (
          <VideoCard key={v.id} href={`/video/${v.slug}`} videoId={v.id} title={v.title} series={v.series} views={formatViews(v.views)} />
        ))}
      </div>
      <Pagination basePath={`/category/${slug}`} page={current} pages={pages} />
    </div>
  );
}
