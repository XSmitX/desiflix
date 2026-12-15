import type { Metadata } from "next";
import { NewestView } from "@/components/CatalogViews";
import { buildKeywords, bilingualDesc, hreflangAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Newest Videos – Fresh Desi Episodes Added Weekly | नए हिंदी एपिसोड",
  description: bilingualDesc(
    "The latest desi short films and episodes on DesiFlix, newest first. Fresh HD videos added every week.",
    "देसीफ्लिक्स पर नए हिंदी एपिसोड और शॉर्ट फिल्में — हर हफ्ते नया कंटेंट, मुफ्त HD में।"
  ),
  keywords: buildKeywords(["new desi episodes", "naya episode"]),
  alternates: { canonical: "/newest", ...hreflangAlternates("/newest") },
};

export default function NewestPage1() {
  return <NewestView current={1} />;
}
