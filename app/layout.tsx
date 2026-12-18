import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/lib/company";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: "SOSICO INDIA PVT. LTD. — Sports Flooring Chemicals, PU Systems & Rubber Granules",
    template: "%s | SOSICO INDIA",
  },
  description:
    "Rajasthan-based manufacturer and exporter of 100 % acrylic court coatings, polyurethane track and indoor systems, SBR / EPDM rubber granules and shock pads, engineered to ITF, World Athletics, FIBA and BWF performance criteria.",
  keywords: [
    "acrylic tennis court coating manufacturer India",
    "synthetic running track PU binder",
    "EPDM granules exporter",
    "SBR rubber granules India",
    "pickleball court paint",
    "indoor PU sports flooring",
    "World Athletics track system",
    "Rajasthan sports flooring chemicals",
    "Jaipur sports flooring chemicals",
  ],
  openGraph: {
    type: "website",
    siteName: company.legalName,
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b132b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
