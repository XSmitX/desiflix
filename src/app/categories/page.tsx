import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_LIST, byCategory, categorySlug } from "@/lib/catalog";
import { bilingual, buildKeywords, bilingualDesc, CATEGORY_HI, hreflangAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Categories – Browse Desi Videos by Genre | हिंदी वीडियो कैटेगरी",
  description: bilingualDesc(
    "Browse DesiFlix by category: romance, drama, comedy, thriller, musical, period, family and suspense. Thousands of free HD videos.",
    "देसीफ्लिक्स कैटेगरी ब्राउज़ करें — रोमांस, ड्रामा, कॉमेडी और भी बहुत कुछ, मुफ्त HD में।"
  ),
  keywords: buildKeywords(["desi categories", "hindi video category", "हिंदी वीडियो"]),
  alternates: { canonical: "/categories", ...hreflangAlternates("/categories") },
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">Categories — कैटेगरी</h1>
      <p className="mt-1 text-sm text-white/55">Browse the library by genre • कैटेगरी से वीडियो खोजें</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORY_LIST.map((c) => {
          const n = byCategory(c).length;
          return (
            <Link key={c} href={`/category/${categorySlug(c)}`} className="poster-fade rounded-xl border border-[var(--color-line)] p-5 transition hover:border-[var(--color-accent)]">
              <div className="text-lg font-bold">{bilingual(c, CATEGORY_HI)}</div>
              <div className="mt-1 text-sm text-white/60">{n} videos</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
