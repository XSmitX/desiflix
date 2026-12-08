import Link from "next/link";

export default function Pagination({
  basePath,
  page,
  pages,
  makeHref,
}: {
  basePath: string;
  page: number;
  pages: number;
  makeHref?: (p: number) => string;
}) {
  const href = makeHref ?? ((p: number) => (p <= 1 ? basePath : `${basePath}/${p}`));
  if (pages <= 1) return null;

  const window: number[] = [];
  for (let p = Math.max(1, page - 2); p <= Math.min(pages, page + 2); p++) window.push(p);

  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-1.5 text-sm" aria-label="Pagination">
      {page > 1 && (
        <Link href={href(page - 1)} rel="prev" className="rounded-md border border-[var(--color-line)] px-3 py-1.5 text-white/70 hover:border-[var(--color-accent)] hover:text-white">
          ← Prev
        </Link>
      )}
      {window[0] > 1 && (
        <>
          <Link href={href(1)} className="rounded-md border border-[var(--color-line)] px-3 py-1.5 text-white/70 hover:text-white">1</Link>
          <span className="px-1 text-white/40">…</span>
        </>
      )}
      {window.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={`rounded-md border px-3 py-1.5 ${p === page ? "border-[var(--color-accent)] bg-[var(--color-accent)] font-bold text-white" : "border-[var(--color-line)] text-white/70 hover:text-white"}`}
        >
          {p}
        </Link>
      ))}
      {window[window.length - 1] < pages && (
        <>
          <span className="px-1 text-white/40">…</span>
          <Link href={href(pages)} className="rounded-md border border-[var(--color-line)] px-3 py-1.5 text-white/70 hover:text-white">{pages}</Link>
        </>
      )}
      {page < pages && (
        <Link href={href(page + 1)} rel="next" className="rounded-md border border-[var(--color-line)] px-3 py-1.5 text-white/70 hover:border-[var(--color-accent)] hover:text-white">
          Next →
        </Link>
      )}
    </nav>
  );
}
