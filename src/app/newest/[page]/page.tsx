import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewestView } from "@/components/CatalogViews";
import { CATALOG } from "@/lib/catalog";

const PER_PAGE = 60;
type Params = { page: string };

export function generateStaticParams(): Params[] {
  const pages = Math.ceil(CATALOG.length / PER_PAGE);
  return Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { page } = await params;
  const current = Number(page) || 0;
  const pages = Math.ceil(CATALOG.length / PER_PAGE);
  if (current < 2 || current > pages) notFound();
  return {
    title: `Newest Videos – Page ${current} of ${pages}`,
    description: "The latest desi short films and episodes on DesiFlix, newest first.",
    alternates: { canonical: `/newest/${current}` },
  };
}

export default async function NewestPageN({ params }: { params: Promise<Params> }) {
  const { page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <NewestView current={current} />;
}
