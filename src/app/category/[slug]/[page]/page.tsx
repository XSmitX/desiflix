import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CatalogViews";
import { CATEGORY_LIST, categorySlug, categoryFromSlug, byCategory, PER_PAGE } from "@/lib/catalog";
import { bilingual, buildKeywords, bilingualDesc, hiName, CATEGORY_HI, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { slug: string; page: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_LIST.flatMap((name) => {
    const pages = Math.max(1, Math.ceil(byCategory(name).length / PER_PAGE));
    return Array.from({ length: pages - 1 }, (_, i) => ({ slug: categorySlug(name), page: String(i + 2) }));
  });
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, page } = await params;
  const name = categoryFromSlug(slug);
  if (!name) notFound();
  const items = byCategory(name);
  const current = Number(page) || 0;
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  if (current < 2 || current > pages) notFound();
  const hi = hiName(name, CATEGORY_HI);
  return {
    title: `${bilingual(name, CATEGORY_HI)} Videos – Page ${current} | ${hi} वीडियो`,
    description: bilingualDesc(
      `Watch ${items.length} free ${name.toLowerCase()} desi videos in HD on DesiFlix. Page ${current} of ${pages}.`,
      `${hi} वीडियो पेज ${current} — मुफ्त HD स्ट्रीमिंग।`
    ),
    keywords: buildKeywords([name, hi, `${name} videos`, `${hi} वीडियो`]),
    alternates: { canonical: `/category/${slug}/${current}`, ...hreflangAlternates(`/category/${slug}/${current}`) },
  };
}

export default async function CategoryPageN({ params }: { params: Promise<Params> }) {
  const { slug, page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <CategoryView slug={slug} current={current} />;
}
