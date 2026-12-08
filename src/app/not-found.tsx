import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-7xl place-items-center px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold">404 – video not found</h1>
      <p className="mt-3 text-white/60">This one may have been removed from the CDN. Try browsing the full catalog instead.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/videos" className="rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-bold text-white">Browse all videos</Link>
        <Link href="/" className="rounded-lg border border-[var(--color-line)] px-5 py-2.5 text-sm font-semibold text-white/80">Go home</Link>
      </div>
    </div>
  );
}
