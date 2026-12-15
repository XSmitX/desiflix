import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewestView } from "@/components/CatalogViews";
import { CATALOG, PER_PAGE } from "@/lib/catalog";
import { buildKeywords, bilingualDesc, hreflangAlternates } from "@/lib/seo";

// Fully prerendered with a synchronous catalog lookup: opt out of the
// instant-shell Suspense requirement for `params`.
export const instant = false;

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
    title: `Newest Videos – Page ${current} of ${pages} | नए एपिसोड`,
    description: bilingualDesc(
      "The latest desi short films and episodes on DesiFlix, newest first.",
      "नए हिंदी एपिसोड — मुफ्त HD स्ट्रीमिंग।"
    ),
    keywords: buildKeywords(["new desi episodes", "naya episode"]),
    alternates: { canonical: `/newest/${current}`, ...hreflangAlternates(`/newest/${current}`) },
  };
}

export default async function NewestPageN({ params }: { params: Promise<Params> }) {
  const { page } = await params;
  const current = Number(page) || 0;
  if (current < 2) notFound();
  return <NewestView current={current} />;
}
