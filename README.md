# DesiFlix

A SEO-optimized video streaming site built with **Next.js 16 (App Router) + React 19 + Tailwind CSS 4**, serving **2,543 real videos** from `cdn.desitales2.com`.

## Run

```bash
npm install
npm run dev     # development
npm run build   # production build (~2,800 static pages)
npm run start   # serve on http://localhost:3000
```

Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) before building so canonicals, sitemap and JSON-LD use your domain.

## How the catalog works

The CDN layout is `https://cdn.desitales2.com/<folder>/<id>/<id>.mp4` where folder is 1000–4000 and the id lives inside its folder's block.

- `npm run probe` — re-scans all 4,000 candidate ids and writes `scripts/cdn-catalog.json` (ids + byte sizes).
- `npm run gencatalog` — enriches that scan with deterministic per-id metadata (title, series, category, date, views, slug) into `src/data/catalog.json`, which is baked into the build.

To pick up newly added CDN videos: `npm run probe && npm run gencatalog && npm run build`.

## Pages

| Route | What |
|---|---|
| `/` | Hero + trending + newest rails, category/series chips |
| `/videos`, `/videos/[page]` | Full catalog, 60/page, sorted by views (43 pages) |
| `/newest`, `/newest/[page]` | Same catalog sorted by publish date |
| `/series`, `/series/[slug]`, `/series/[slug]/[page]` | 16 series with paginated episode lists |
| `/categories`, `/category/[slug]/[page]` | 8 categories with paginated grids |
| `/video/[slug]` | Watch page: HTML5 player (CDN supports HTTP range requests, so seeking works), related rail, prev/next episode |
| `/search?q=` | Client-visible search over title/series/category/id (noindexed) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated SEO assets |

## SEO

- Static prerender of every video/series/category page (~2,757 pages)
- Per-page `<title>`, description, canonical URL (paginated pages included)
- `VideoObject` + `BreadcrumbList` + `WebSite`(SearchAction) JSON-LD on every watch page
- Open Graph + generated OG image, `og:video` pointing at the CDN mp4
- 2,662-URL sitemap, robots.txt (search pages disallowed)
- Invalid slugs/pages return real HTTP 404s via middleware (`src/middleware.ts`) — no soft 404s
- Cards hover-preview the actual video; posters are generated gradient art (the CDN serves no thumbnails)

## Adding a real domain

Build with `NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run build`, deploy (Vercel/Node host), and submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
