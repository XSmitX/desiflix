import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_LIST, byCategory, categorySlug } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Categories – Browse Desi Videos by Genre",
  description: "Browse DesiFlix by category: romance, drama, comedy, thriller, musical, period, family and suspense. Thousands of free HD videos.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Categories</h1>
      <p className="mt-1 text-sm text-white/55">Browse the library by genre</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORY_LIST.map((c) => {
          const n = byCategory(c).length;
          return (
            <Link key={c} href={`/category/${categorySlug(c)}`} className="poster-fade rounded-xl border border-[var(--color-line)] p-5 transition hover:border-[var(--color-accent)]">
              <div className="text-lg font-bold">{c}</div>
              <div className="mt-1 text-sm text-white/60">{n} videos</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
