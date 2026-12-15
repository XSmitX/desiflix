import type { Metadata } from "next";
import { VideosView } from "@/components/CatalogViews";
import { buildKeywords, bilingualDesc, hreflangAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "All Videos – 2,543+ Desi Hot Web Series & Episodes Free in HD | सभी हिंदी वीडियो",
  description: bilingualDesc(
    "Browse the complete DesiFlix catalog: 2,543 desi hot web series episodes and short films streaming free in HD, sorted by views.",
    "देसीफ्लिक्स की पूरी लाइब्रेरी — 2,543+ मुफ्त हिंदी वेब सीरीज और शॉर्ट फिल्में HD में देखें।"
  ),
  keywords: buildKeywords(["all desi videos", "sabhi video"]),
  alternates: { canonical: "/videos", ...hreflangAlternates("/videos") },
};

export default function VideosPage1() {
  return <VideosView current={1} />;
}
