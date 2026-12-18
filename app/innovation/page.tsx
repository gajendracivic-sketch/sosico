import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Factory, FlaskConical, Handshake, Lightbulb } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Photo from "@/components/ui/Photo";
import PipelineGrid from "@/components/innovation/PipelineGrid";
import CourtHealthCheck from "@/components/innovation/CourtHealthCheck";
import { innovations, makeInIndia } from "@/lib/innovation";

export const metadata: Metadata = {
  title: "Innovation Lab — New Sports Surface Technologies for India",
  description:
    "SOSICO's R&D pipeline: Full-PUR competition track systems, cool-roof court coatings, castor-oil bio-based PU binders, recycled-rubber cushion coats, prefabricated track rolls and more — plus a free Court Health Check tool.",
  alternates: { canonical: "/innovation" },
};

const tools = [
  { icon: Lightbulb, title: "Court Health Check", text: "Free self-assessment that turns five questions into a maintenance plan.", href: "#health-check" },
  { icon: FlaskConical, title: "Court Colour Visualiser", text: "To-scale court designer using the SOSICO shade card.", href: "/visualiser" },
  { icon: Factory, title: "Layer System Explorer", text: "Interactive 3D cross-sections of every build-up.", href: "/systems" },
  { icon: Handshake, title: "Tender Spec Builder", text: "Copy-ready specification clauses for tenders.", href: "/engineering#boq" },
];

export default function InnovationPage() {
  return (
    <>
      <PageHero
        photo="lab"
        eyebrow="SOSICO Innovation Lab"
        title="Building the sports surfaces India still imports."
        intro="Our R&D focuses on materials that Indian courts, tracks and halls mostly source from abroad today — re-engineered for Indian heat, monsoon and budgets, and made with local raw materials."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#pipeline" className="flex items-center gap-2 rounded-full bg-terra px-6 py-3 font-semibold text-white shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
            See the R&D pipeline <ArrowUpRight size={18} />
          </a>
          <a href="#health-check" className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10">
            Try the Court Health Check
          </a>
        </div>
      </PageHero>

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {makeInIndia.map((m) => (
            <div key={m.k} className="bg-white px-5 py-7 sm:px-8">
              <p className="font-heading text-lg font-bold text-navy">{m.k}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pipeline" className="scroll-mt-24 bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="R&D pipeline"
            title={`${innovations.length} technologies we are developing.`}
            intro="Each project starts from a real problem on Indian sites. Stages are shown honestly — none of these is on sale yet. Partners, institutes and pilot sites are welcome to work with us."
          />
          <div className="mt-12">
            <PipelineGrid />
          </div>
        </div>
      </section>

      <section id="health-check" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Free digital tool"
            title="Court Health Check."
            intro="Answer five questions about an existing outdoor court and get a health score with a step-by-step SOSICO repair or recoat plan — in under a minute."
          />
          <Reveal className="mt-12">
            <CourtHealthCheck />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
        <div className="tech-grid-dark absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              eyebrow="Digital-first sports surfaces"
              title="Tools that make specifying and maintaining courts simpler."
              intro="Alongside new chemistry, we are building free digital tools for owners, architects and contractors — so the right surface is chosen, installed and maintained correctly."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {tools.map((t) => (
                <Link key={t.title} href={t.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-leaf">
                  <t.icon size={20} className="text-leaf" />
                  <p className="mt-3 font-heading font-bold">{t.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{t.text}</p>
                </Link>
              ))}
            </div>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <Photo name="lab" className="col-span-2 aspect-[16/9] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
            <Photo name="granules" className="aspect-square rounded-3xl" sizes="25vw" />
            <Photo name="factory" className="aspect-square rounded-3xl" sizes="25vw" />
          </Reveal>
        </div>
      </section>

      <section className="bg-offwhite py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Collaborate with us"
            title="Pilot sites, research partners and early adopters wanted."
            intro="Schools, clubs, municipalities, sports academies and research institutes can host pilot installations or co-develop new materials with SOSICO."
          />
          <Link href={`/about?message=${encodeURIComponent("Interested in SOSICO Innovation Lab pilot / partnership.")}#inquiry`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-terra px-7 py-3.5 font-semibold text-white shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
            Become a pilot partner <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
