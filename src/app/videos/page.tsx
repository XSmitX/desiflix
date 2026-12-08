import type { Metadata } from "next";
import { VideosView } from "@/components/CatalogViews";

export const metadata: Metadata = {
  title: "All Videos – 2,543+ Desi Short Films & Episodes in HD",
  description:
    "Browse the complete DesiFlix catalog: 2,543 desi short films, web series episodes and stories streaming free in HD. Sorted by views, page by page.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage1() {
  return <VideosView current={1} />;
}
