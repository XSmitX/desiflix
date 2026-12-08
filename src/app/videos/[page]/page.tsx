import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideosView } from "@/components/CatalogViews";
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
    title: `All Videos – Page ${current} of ${pages}`,
    description: "Browse the complete DesiFlix catalog: 2,543 desi short films, web series episodes and stories streaming free in HD.",
    alternates: { canonical: `/videos/${current}` },
  };
}

export default async function VideosPageN({ params }: { params: Promise<Params> }) {
  const { page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <VideosView current={current} />;
}
