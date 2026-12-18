import type { Metadata } from "next";
import { Boxes, Container, Droplets, FlaskConical, Gauge, PackageCheck, Tag, Truck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import StatsBand from "@/components/ui/StatsBand";
import Reveal from "@/components/ui/Reveal";
import LabInstruments from "@/components/about/LabInstruments";
import InquiryForm from "@/components/about/InquiryForm";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "About SOSICO — Sports Flooring Factory, QC Lab & Exports",
  description:
    "SOSICO INDIA PVT. LTD. — sports flooring manufacturer with a factory in Reengus (Sikar) and registered office in Jaipur, Rajasthan. In-house QC lab, OEM / private-label supply and exports to Dubai, UAE, GCC and Africa.",
  alternates: { canonical: "/about" },
};

const process = [
  { icon: Boxes, title: "Raw-material intake", text: "Every lot of acrylic emulsion, MDI, polyol, pigment and rubber is sampled and checked against its certificate of analysis." },
  { icon: Droplets, title: "Dispersion & reaction", text: "High-speed dispersion for acrylics; nitrogen-blanketed, moisture-free reactors for PU pre-polymers." },
  { icon: Gauge, title: "Batch QC release", text: "Viscosity, solids, density, NCO % and colour ΔE are measured and logged before a batch is released." },
  { icon: PackageCheck, title: "Filling & traceability", text: "Filled into sealed HDPE / steel drums, each label carrying batch number, date of manufacture and shelf-life." },
];

const oem = [
  { icon: Tag, title: "Private-label drums & bags", text: "Your brand, colours and multilingual labels on 20 L pails, 200 L drums and 25 kg bags." },
  { icon: FlaskConical, title: "Formulation tuning", text: "Pot life, open time, pace and colour adapted to your climate and application crews." },
  { icon: Container, title: "Container-load logistics", text: "Palletised, shrink-wrapped and fumigation-free FCL / LCL shipments via Mundra and Nhava Sheva ports." },
  { icon: Truck, title: "Technical onboarding", text: "Application manuals, TDS / SDS in your language and site supervision for first installations." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About & Global Exports"
        title="Made in Rajasthan. Specified around the world."
        intro={`${company.legalName} formulates and manufactures the complete chemistry of a sports surface — acrylic coatings, polyurethane binders and resins, and synthetic rubber — with batch-level QC and export-ready packaging.`}
      />

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Manufacturing facility" title="From raw polymer to sealed drum, under one roof." intro="Three dedicated production lines — water-based acrylic dispersion, moisture-free polyurethane synthesis and rubber granule grading — share one quality system and one laboratory." />
          <div className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-line md:block" />
            {process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="relative">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-navy text-white shadow-lg">
                  <p.icon size={24} />
                </span>
                <p className="mt-5 font-mono text-[11px] text-terra">STAGE {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-16">
            <StatsBand />
          </div>
        </div>
      </section>

      <section id="lab" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="In-house QC laboratory" title="Every batch is tested before it ships." intro="Our laboratory tests both the liquid products and finished, cured surface panels — so the numbers on our TDS are the numbers on your court." />
          <div className="mt-12">
            <LabInstruments />
          </div>
        </div>
      </section>

      <section id="oem" className="relative scroll-mt-24 overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div className="tech-grid-dark absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="OEM & export supply" title="Your brand. Our chemistry. Delivered by the container." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {oem.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <o.icon size={26} className="text-terra" />
                <h3 className="mt-5 text-lg font-bold">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{o.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 font-mono text-sm sm:grid-cols-3">
            {[
              ["20′ FCL — acrylics", "80 × 200 L drums · 20 pallets"],
              ["20′ FCL — granules", "≈ 18 – 20 t in 25 kg bags / jumbo bags"],
              ["Incoterms", "EXW Reengus (Sikar) · FOB Mundra · CIF destination"],
            ].map(([k, v]) => (
              <div key={k} className="bg-navy p-5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400">{k}</p>
                <p className="mt-1 text-white">{v}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 text-sm text-slate-400">Export regions: {company.exportRegions.join(" · ")}</p>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-24 bg-offwhite py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="B2B inquiry" title="Contractor, distributor or OEM partner?" intro="Tell us about your project or market. Our export desk replies with pricing, TDS / SDS, packaging and shipping options — usually within one business day." />
            <div className="mt-8 space-y-3 text-sm">
              <p className="font-mono text-slate-500">Export desk</p>
              <a href={`mailto:${company.email}`} className="block font-heading text-xl font-bold text-court">{company.email}</a>
              <p className="text-slate-600">
                Phone: <a href={company.phoneHref} className="font-semibold text-navy hover:text-court">{company.phone}</a>
              </p>
              <p className="text-slate-600">
                WhatsApp: <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:text-court">{company.whatsapp}</a>
              </p>
              <p className="pt-2 font-mono text-slate-500">Factory</p>
              <address className="not-italic text-slate-600">
                {company.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <p className="pt-2 font-mono text-slate-500">Registered office</p>
              <address className="not-italic text-slate-600">
                {company.registeredAddressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
