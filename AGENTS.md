<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Media & playback

- Video playback (and hover / long-press previews) streams through `/api/stream/[id]` — the CDN blocks direct browser requests (WAF/hotlink protection).
- **No thumbnails by user request (laggy)**: every card renders the deterministic `TeaserArt` poster (`src/components/TeaserArt.tsx`). Do not reintroduce thumbnail probing, frame capture, or a `thumbs/` directory.
- Keep at most ONE concurrent `/api/stream` preview stream — a global claim in `VideoCard.tsx` enforces this. ~30 parallel 3 MB streams OOM-killed the dev server in this sandbox; don't raise the Node heap above ~1 GB.

## SEO (bilingual English + Hindi)

- All metadata flows through `src/lib/seo.ts` (keyword sets, `SERIES_HI`/`CATEGORY_HI` Hindi names, `buildKeywords`, `hreflangAlternates`). Keep new routes on it — never hand-write English-only titles.
- Every indexable route emits hreflang `en-IN`/`hi-IN`/`x-default` (absolute URLs via `NEXT_PUBLIC_SITE_URL` — set it in production or hreflang falls back to a placeholder domain).
- Watch pages carry bilingual `VideoObject` JSON-LD (`alternateName`, `inLanguage: hi-IN`) plus a "Related searches" chip row; sitemap entries carry `alternates.languages`.


