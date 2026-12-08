import type { Metadata } from "next";
import { NewestView } from "@/components/CatalogViews";

export const metadata: Metadata = {
  title: "Newest Videos – Fresh Desi Episodes Added Weekly",
  description: "The latest desi short films and episodes on DesiFlix, newest first. Fresh HD videos added every week.",
  alternates: { canonical: "/newest" },
};

export default function NewestPage1() {
  return <NewestView current={1} />;
}
