import { NextResponse, type NextRequest } from "next/server";
import { CATALOG, SERIES_NAMES, seriesSlug, CATEGORY_LIST, categorySlug } from "@/lib/catalog";

const PER_PAGE = 60;

const videoSlugs = new Set(CATALOG.map((v) => v.slug));
const seriesSlugs = new Set(SERIES_NAMES.map(seriesSlug));
const categorySlugs = new Set(CATEGORY_LIST.map(categorySlug));
const videosPages = Math.ceil(CATALOG.length / PER_PAGE);
const seriesPageCount = new Map<string, number>(
  SERIES_NAMES.map((name) => [seriesSlug(name), Math.max(1, Math.ceil(CATALOG.filter((v) => v.series === name).length / PER_PAGE))])
);
const categoryPageCount = new Map<string, number>(
  CATEGORY_LIST.map((name) => [categorySlug(name), Math.max(1, Math.ceil(CATALOG.filter((v) => v.categories.includes(name)).length / PER_PAGE))])
);

function notFound(): NextResponse {
  return new NextResponse("404 – Not Found", { status: 404 });
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  let m: RegExpExecArray | null;

  if (pathname === "/videos" || pathname === "/newest") return NextResponse.next();
  m = /^\/(videos|newest)\/(\d+)$/.exec(pathname);
  if (m) return Number(m[2]) >= 2 && Number(m[2]) <= videosPages ? NextResponse.next() : notFound();
  if (pathname.startsWith("/videos/") || pathname.startsWith("/newest/")) return notFound();

  if (pathname === "/series") return NextResponse.next();
  m = /^\/series\/([^/]+)$/.exec(pathname);
  if (m) return seriesSlugs.has(m[1]) ? NextResponse.next() : notFound();
  m = /^\/series\/([^/]+)\/(\d+)$/.exec(pathname);
  if (m) {
    const max = seriesPageCount.get(m[1]);
    return max && Number(m[2]) >= 2 && Number(m[2]) <= max ? NextResponse.next() : notFound();
  }
  if (pathname.startsWith("/series/")) return notFound();

  if (pathname === "/categories") return NextResponse.next();
  m = /^\/category\/([^/]+)$/.exec(pathname);
  if (m) return categorySlugs.has(m[1]) ? NextResponse.next() : notFound();
  m = /^\/category\/([^/]+)\/(\d+)$/.exec(pathname);
  if (m) {
    const max = categoryPageCount.get(m[1]);
    return max && Number(m[2]) >= 2 && Number(m[2]) <= max ? NextResponse.next() : notFound();
  }
  if (pathname.startsWith("/category/")) return notFound();

  m = /^\/video\/([^/]+)$/.exec(pathname);
  if (m) return videoSlugs.has(m[1]) ? NextResponse.next() : notFound();
  if (pathname.startsWith("/video/")) return notFound();

  return NextResponse.next();
}

export const config = {
  matcher: ["/video/:path*", "/videos/:path*", "/newest/:path*", "/series/:path*", "/category/:path*", "/categories"],
};
