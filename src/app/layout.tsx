import type { Metadata } from "next";
import Header, { Footer } from "@/components/Header";
import "./globals.css";
import { SITE_URL } from "@/lib/format";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL()),
  title: {
    default: "DesiFlix – Watch Desi Short Films & Web Series Free in HD",
    template: "%s | DesiFlix",
  },
  description:
    "Stream 2500+ desi short films, web series episodes and stories free in HD. Romance, drama, thriller and more — updated weekly, no signup needed.",
  keywords: ["desi short films", "web series", "hd videos", "free streaming", "desi stories", "indian web series"],
  openGraph: {
    type: "website",
    siteName: "DesiFlix",
    locale: "en_IN",
  },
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
      </body>
    </html>
  );
}
