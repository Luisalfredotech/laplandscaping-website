import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Hardscape & Irrigation Contractor Charlotte NC | LAPlandscaping",
    template: "%s | LAPlandscaping",
  },
  description:
    "LAPlandscaping is Mecklenburg County's trusted hardscape and irrigation contractor. Paver patios, retaining walls, outdoor kitchens & sprinkler systems in Charlotte, Huntersville, Cornelius, Davidson & Matthews NC. Call for a free quote.",
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: { siteName: SITE_CONFIG.name, locale: "en_US", type: "website" },
  verification: { google: "MREqCWbUxTO_41llf7sUd47DFZcUI91aCYG9TkNrlHc" },
  other: { "geo.region": "US-NC", "geo.placename": "Charlotte, NC" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-white text-[#1a1a1a]">
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
