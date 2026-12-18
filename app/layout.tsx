import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/lib/company";
import JsonLd from "@/components/seo/JsonLd";
import { factoryLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: "Sports Flooring Manufacturer in India & Dubai | SOSICO",
    template: "%s | SOSICO Sports Flooring",
  },
  description:
    "SOSICO is a sports flooring manufacturer and supplier in India serving India and Dubai / UAE: acrylic pickleball, tennis and basketball court coatings, PU synthetic running tracks, indoor PU sports floors, EPDM / SBR rubber flooring and playground surfacing. Factory in Rajasthan.",
  applicationName: "SOSICO Sports Flooring",
  keywords: [
    "sports flooring manufacturer",
    "sports flooring manufacturer in India",
    "sports flooring company Dubai",
    "sports flooring supplier UAE",
    "pickleball court manufacturer",
    "pickleball court construction India",
    "pickleball court Dubai",
    "tennis court flooring",
    "tennis court construction India",
    "acrylic tennis court coating",
    "basketball court flooring",
    "outdoor basketball court construction",
    "synthetic running track manufacturer",
    "PU running track India",
    "athletic track Dubai",
    "indoor sports flooring",
    "badminton court flooring",
    "EPDM rubber flooring",
    "EPDM granules supplier",
    "SBR rubber granules India",
    "playground rubber flooring",
    "sports court contractor",
    "sports flooring Jaipur",
    "sports flooring Rajasthan",
  ],
  alternates: { canonical: "/" },
  category: "Sports flooring",
  creator: company.legalName,
  publisher: company.legalName,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "SOSICO Sports Flooring",
    locale: "en_IN",
    alternateLocale: ["en_AE"],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: {
    // Set these in the hosting environment after adding the site to Google Search Console / Bing Webmaster Tools.
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  other: { "geo.region": "IN-RJ", "geo.placename": "Jaipur" },
};

export const viewport: Viewport = {
  themeColor: "#0b132b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={[organizationLd, websiteLd, factoryLd]} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
