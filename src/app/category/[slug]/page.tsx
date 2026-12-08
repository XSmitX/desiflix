import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CatalogViews";
import { CATEGORY_LIST, categorySlug, categoryFromSlug, byCategory } from "@/lib/catalog";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CATEGORY_LIST.map((name) => ({ slug: categorySlug(name) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const name = categoryFromSlug(slug);
  if (!name) notFound();
  const n = byCategory(name).length;
  return {
    title: `${name} Videos – ${n} Free HD Desi ${name} Titles`,
    description: `Watch ${n} free ${name.toLowerCase()} desi videos in HD on DesiFlix. Curated from the best desi series and short films. No signup.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default async function CategoryPage1({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  return <CategoryView slug={slug} current={1} />;
}
