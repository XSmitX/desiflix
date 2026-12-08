import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CatalogViews";
import { CATEGORY_LIST, categorySlug, categoryFromSlug, byCategory } from "@/lib/catalog";

const PER_PAGE = 60;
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
  return {
    title: `${name} Videos – ${items.length} Free HD Desi ${name} Titles – Page ${current}`,
    description: `Watch ${items.length} free ${name.toLowerCase()} desi videos in HD on DesiFlix. Page ${current} of ${pages}.`,
    alternates: { canonical: `/category/${slug}/${current}` },
  };
}

export default async function CategoryPageN({ params }: { params: Promise<Params> }) {
  const { slug, page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <CategoryView slug={slug} current={current} />;
}
