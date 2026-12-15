import Link from "next/link";
import { CATALOG, CATEGORY_LIST, SERIES_NAMES, categorySlug, seriesSlug } from "@/lib/catalog";
import { bilingual, CATEGORY_HI, SERIES_HI } from "@/lib/seo";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[rgba(10,10,15,0.85)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[var(--color-accent)] text-sm text-white">D</span>
          <span>
            Desi<span className="text-[var(--color-accent2)]">Flix</span>
          </span>
          <span className="chip-18 ml-1">18+</span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-white/70 md:flex">
          <Link className="rounded px-2.5 py-1.5 hover:bg-white/5 hover:text-white" href="/videos">Videos</Link>
          <Link className="rounded px-2.5 py-1.5 hover:bg-white/5 hover:text-white" href="/series">Series</Link>
          <Link className="rounded px-2.5 py-1.5 hover:bg-white/5 hover:text-white" href="/categories">Categories</Link>
        </nav>
        <form action="/search" className="ml-auto flex w-40 items-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-1.5 focus-within:border-[var(--color-accent)] sm:w-64">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/40">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            name="q"
            placeholder="Search 2,543 videos…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-white/35"
            aria-label="Search videos"
          />
        </form>
      </div>
      <div className="mx-auto max-w-7xl overflow-x-auto px-4 pb-2 text-xs text-white/60 md:hidden [scrollbar-width:none]">
        <div className="flex gap-2">
          <Link href="/videos" className="whitespace-nowrap rounded-full border border-[var(--color-line)] px-3 py-1">All</Link>
          {CATEGORY_LIST.map((c) => (
            <Link key={c} href={`/category/${categorySlug(c)}`} className="whitespace-nowrap rounded-full border border-[var(--color-line)] px-3 py-1">{c}</Link>
          ))}
          <Link href="/series" className="whitespace-nowrap rounded-full border border-[var(--color-line)] px-3 py-1">Series</Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--color-line)] bg-[var(--color-panel)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-extrabold">
            Desi<span className="text-[var(--color-accent2)]">Flix</span>
            <span className="chip-18">18+</span>
          </div>
          <p className="mt-2 text-sm text-white/50">
            Stream {CATALOG.length.toLocaleString()}+ desi short films and episodes free. FHD playback, updated weekly.
            Restricted to adults — 18+ only.
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-white/35">
            This website contains age-restricted materials. All models are 18 years of age or older. By using this site
            you confirm you are of legal age in your jurisdiction. Protect minors: use parental control software on
            shared devices.
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-white/45">
            DesiFlix is a free streaming site for desi hot web series, hindi short films and new episodes — watch online
            in HD without registration. देसीफ्लिक्स: मुफ़्त हिंदी हॉट वेब सीरीज, देसी शॉर्ट फिल्म और नए एपिसोड — बिना
            रजिस्ट्रेशन HD में देखें। Bhabhi series, gaon ki kahani, raat ki kahani और भी बहुत कुछ।
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white/80">Browse</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-white/50">
            <li><Link className="hover:text-white" href="/videos">All videos</Link></li>
            <li><Link className="hover:text-white" href="/series">Series</Link></li>
            <li><Link className="hover:text-white" href="/categories">Categories</Link></li>
            <li><Link className="hover:text-white" href="/search">Search</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white/80">Top categories</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-white/50">
            {CATEGORY_LIST.slice(0, 5).map((c) => (
              <li key={c}><Link className="hover:text-white" href={`/category/${categorySlug(c)}`}>{bilingual(c, CATEGORY_HI)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white/80">Popular series</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-white/50">
            {SERIES_NAMES.slice(0, 5).map((s) => (
              <li key={s}><Link className="hover:text-white" href={`/series/${seriesSlug(s)}`}>{bilingual(s, SERIES_HI)}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--color-line)] py-4 text-center text-xs text-white/40">
        © 2026 DesiFlix. All videos served from cdn.desitales2.com.
      </div>
    </footer>
  );
}
