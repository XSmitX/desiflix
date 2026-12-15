import catalogJson from "@/data/catalog.json";
import { folderOf, videoUrl } from "@/lib/cdn";

export type Video = {
  id: number;
  bytes: number;
  title: string;
  series: string;
  published: string;
  views: number;
  slug: string;
  categories: string[];
};

export const CATALOG: Video[] = catalogJson as Video[];

export const SERIES_NAMES: string[] = [...new Set(CATALOG.map((v) => v.series))].sort();
export const CATEGORY_LIST: string[] = [...new Set(CATALOG.flatMap((v) => v.categories))].sort();

const bySlug = new Map(CATALOG.map((v) => [v.slug, v]));
const byId = new Map(CATALOG.map((v) => [v.id, v]));

export function getVideo(slug: string): Video | undefined {
  return bySlug.get(slug);
}

export function getVideoById(id: number): Video | undefined {
  return byId.get(id);
}

export function srcOf(v: Video): string {
  return videoUrl(v.id);
}

export function seriesSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function seriesFromSlug(slug: string): string | undefined {
  return SERIES_NAMES.find((n) => seriesSlug(n) === slug);
}

export function categorySlug(name: string): string {
  return name.toLowerCase();
}

export function categoryFromSlug(slug: string): string | undefined {
  return CATEGORY_LIST.find((n) => categorySlug(n) === slug);
}

export function bySeries(name: string): Video[] {
  return CATALOG.filter((v) => v.series === name);
}

export function byCategory(name: string): Video[] {
  return CATALOG.filter((v) => v.categories.includes(name));
}

export function paginate<T>(items: T[], page: number, perPage: number): { items: T[]; pages: number; total: number } {
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const clamped = Math.min(Math.max(1, page), pages);
  return {
    items: items.slice((clamped - 1) * perPage, clamped * perPage),
    pages,
    total,
  };
}

/** Site-wide listing page size — every listing view, [page] route and the
 *  middleware slug validator MUST use this single constant (user-set: 40). */
export const PER_PAGE = 40;

export function related(v: Video, count = 12): Video[] {
  const scored = CATALOG.filter((o) => o.id !== v.id).map((o) => {
    let s = 0;
    if (o.series === v.series) s += 2;
    s += o.categories.filter((c) => v.categories.includes(c)).length;
    s += 1 / (1 + Math.abs(o.id - v.id) / 100);
    return { o, s };
  });
  scored.sort((a, b) => b.s - a.s);
  return scored.slice(0, count).map((x) => x.o);
}

export function searchVideos(q: string): Video[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const words = needle.split(/\s+/);
  return CATALOG.map((v) => {
    const hay = `${v.title} ${v.series} ${v.categories.join(" ")} ${v.id}`.toLowerCase();
    let score = 0;
    for (const w of words) {
      if (hay.includes(w)) score += hay.includes(` ${w}`) ? 2 : 1;
      if (v.title.toLowerCase().includes(w)) score += 2;
    }
    return { v, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.v.views - a.v.views)
    .map((x) => x.v);
}

export function newest(n = 20): Video[] {
  return [...CATALOG].sort((a, b) => b.published.localeCompare(a.published)).slice(0, n);
}

export function trending(n = 20): Video[] {
  return [...CATALOG].sort((a, b) => b.views - a.views).slice(0, n);
}

export { folderOf };
