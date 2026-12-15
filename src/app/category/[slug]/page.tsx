import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CatalogViews";
import { CATEGORY_LIST, categorySlug, categoryFromSlug, byCategory } from "@/lib/catalog";
import { bilingual, buildKeywords, bilingualDesc, hiName, CATEGORY_HI, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_LIST.map((name) => ({ slug: categorySlug(name) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const name = categoryFromSlug(slug);
  if (!name) notFound();
  const n = byCategory(name).length;
  const hi = hiName(name, CATEGORY_HI);
  return {
    title: `${bilingual(name, CATEGORY_HI)} Videos – ${n} Free HD Titles | ${hi} वीडियो`,
    description: bilingualDesc(
      `Watch ${n} free ${name.toLowerCase()} desi videos in HD on DesiFlix — curated from the best desi series and short films, no signup.`,
      `${hi} कैटेगरी के ${n} मुफ्त वीडियो HD में देखें — बिना रजिस्ट्रेशन।`
    ),
    keywords: buildKeywords([name, hi, `${name} videos`, `${hi} वीडियो`, `${name} web series`]),
    alternates: { canonical: `/category/${slug}`, ...hreflangAlternates(`/category/${slug}`) },
  };
}

export default async function CategoryPage1({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  return <CategoryView slug={slug} current={1} />;
}
