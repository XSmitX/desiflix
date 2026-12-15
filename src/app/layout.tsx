import type { Metadata } from "next";
import Header, { Footer } from "@/components/Header";
import AgeGate from "@/components/AgeGate";
import "./globals.css";
import { SITE_URL } from "@/lib/format";
import { buildKeywords, hreflangAlternates, SITE_TAGLINE_HI } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL()),
  title: {
    default: `DesiFlix — Watch Free Hindi Hot Web Series | ${SITE_TAGLINE_HI}`,
    template: "%s | DesiFlix",
  },
  description:
    "Stream 2500+ desi short films and web series episodes free in HD — romance, drama, thriller and more, updated weekly, no signup. देसीफ्लिक्स पर 2500+ मुफ्त हिंदी हॉट वेब सीरीज और शॉर्ट फिल्में HD में देखें — बिना रजिस्ट्रेशन।",
  keywords: buildKeywords(["desiflix", "desiflix web series"]),
  alternates: { canonical: "/", ...hreflangAlternates("/") },
  openGraph: {
    type: "website",
    siteName: "DesiFlix",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
  },
  // Standard RTA (Restricted To Adults) site label required for 18+ sites;
  // lets parental-control filters classify the site correctly.
  other: { rating: "RTA-5042-1996-1400-1577-RTA" },
  referrer: "no-referrer",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <AgeGate />
      </body>
    </html>
  );
}
