import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import TenderBuilder from "@/components/engineering/TenderBuilder";
import SubstrateChecklist from "@/components/engineering/SubstrateChecklist";
import DocumentLibrary from "@/components/engineering/DocumentLibrary";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Sports Flooring Specifications, BOQ & Data Sheets",
  description:
    "Free tender BOQ and specification builder, substrate inspection checklist, technical data sheets and DXF cross-sections for tennis, pickleball, basketball courts, running tracks and indoor sports floors.",
  alternates: { canonical: "/engineering" },
};

export default function EngineeringPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering & Tender Center"
        title="Specification tools for architects, consultants and tender engineers."
        intro="Generate ready-to-paste technical specifications and BOQs, verify the substrate before a single drum is opened, and download layer-separated CAD sections for your drawings."
      >
        <div className="flex flex-wrap gap-3 font-mono text-[11px]">
          {["EN 14877", "EN 14904", "EN 14808", "EN 13036-4", "ASTM F2157", "ASTM D4541", "ASTM F2170", "World Athletics"].map((s) => (
            <span key={s} className="rounded-full border border-white/20 px-3 py-1.5 text-slate-300">{s}</span>
          ))}
        </div>
      </PageHero>

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="01 · Tender BOQ & Specification Builder" title="Select a surface. Copy the specification." intro="Clauses reference measurable values — solids, thickness, force reduction, British Pendulum skid value — so bids can be compared on performance, not just price." />
          <Reveal className="mt-10">
            <TenderBuilder />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="02 · Substrate inspection" title="Most coating failures start below the coating." intro="Use this interactive checklist on site before priming. Every item maps to a test method your consultant will recognise." />
          <div className="mt-10">
            <SubstrateChecklist />
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="03 · Document library" title="TDS, safety data and CAD sections." intro="Download TDS summaries and DXF cross-sections instantly. Full controlled TDS and 16-section GHS Safety Data Sheets are issued on request with batch reference." />
          <div className="mt-10">
            <DocumentLibrary />
          </div>
        </div>
      </section>
    </>
  );
}
