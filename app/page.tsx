import Link from "next/link";
import { ArrowUpRight, FileText, Globe2, FlaskConical } from "lucide-react";
import Hero from "@/components/home/Hero";
import CertBar from "@/components/home/CertBar";
import DivisionShowcase from "@/components/home/DivisionShowcase";
import CoverageEstimator from "@/components/home/CoverageEstimator";
import InteractiveLayerExplorer from "@/components/InteractiveLayerExplorer";
import SectionHeading from "@/components/ui/SectionHeading";
import StatsBand from "@/components/ui/StatsBand";
import Reveal from "@/components/ui/Reveal";
import SportsGrid from "@/components/sports/SportsGrid";
import FactoryToFinish from "@/components/home/FactoryToFinish";
import AudiencePaths from "@/components/home/AudiencePaths";
import ContactBand from "@/components/home/ContactBand";
import PipelineGrid from "@/components/innovation/PipelineGrid";
import CourtVisualiser from "@/components/visualiser/CourtVisualiser";

export default function Home() {
  return (
    <>
      <Hero />
      <CertBar />

      <section className="bg-offwhite py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Surfaces for every sport"
              title="Courts, tracks and halls — engineered for the game played on them."
              intro="Choose a sport to see the recommended build-up, the SOSICO products in every layer and the standards each surface is designed around."
            />
            <Reveal>
              <Link href="/sports" className="group flex items-center gap-1.5 font-semibold text-court">
                All sports <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12">
            <SportsGrid />
          </div>
        </div>
      </section>

      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Signature tool · 8-Layer Court Explorer"
              title="Every millimetre of the court, opened up."
              intro="Hover or click any layer to slide it out of the stack. The inspection panel shows the exact SOSICO product, dry film thickness, consumption and the lab standard it is tested to — with a live technical animation of what that layer does."
            />
            <Reveal>
              <Link href="/systems" className="group flex items-center gap-1.5 font-semibold text-court">
                Open the full Systems Visualiser <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="mt-12">
            <InteractiveLayerExplorer compact />
          </Reveal>
        </div>
      </section>

      <section className="bg-offwhite py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Three manufacturing divisions"
            title="One supplier from primer to the final line."
            intro="Acrylic emulsions, polyurethane elastomers and synthetic rubber are produced and quality-controlled under one roof at our Reengus (Sikar), Rajasthan factory — so every layer in your specification is chemically compatible with the next."
          />
          <div className="mt-14">
            <DivisionShowcase />
          </div>
        </div>
      </section>

      <FactoryToFinish />

      <section className="bg-offwhite py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="SOSICO Innovation Lab"
              title="Building the sports surfaces India still imports."
              intro="Full-PUR competition tracks, combi-elastic indoor floors, cool-roof court coatings, castor-oil bio-binders, recycled-rubber cushion coats and more — new materials engineered for Indian heat and monsoon, made with local raw materials."
            />
            <Reveal>
              <Link href="/innovation" className="group flex items-center gap-1.5 font-semibold text-court">
                Full R&D pipeline <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12">
            <PipelineGrid limit={4} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 sm:py-28">
        <div className="tech-grid-dark absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="Measured, not marketed" title="Numbers our QC lab signs off on." />
          <div className="mt-12">
            <StatsBand />
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Court colour visualiser"
              title="Design your court in SOSICO colours."
              intro="Pick a sport, colour each zone from our shade card and send the design to us for a quotation — or download it for your client."
            />
            <Reveal>
              <Link href="/visualiser" className="group flex items-center gap-1.5 font-semibold text-court">
                Open full visualiser <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="mt-12">
            <CourtVisualiser compact />
          </Reveal>
        </div>
      </section>

      <AudiencePaths />

      <section className="bg-offwhite py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="For contractors & quantity surveyors"
            title="Court material & coverage estimator."
            intro="Enter the court dimensions, choose a system and get kilograms, litres and the exact drum, pail and bag count — ready to paste into a quotation."
          />
          <Reveal className="mt-12">
            <CoverageEstimator />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-3">
          {[
            { icon: FileText, title: "Tender BOQ & Spec Builder", text: "Generate copy-ready specification clauses with EN, ASTM and World Athletics references for government and private tenders.", href: "/engineering#boq", cta: "Build a specification" },
            { icon: FlaskConical, title: "In-house QC Laboratory", text: "Brookfield viscometry, Taber abrasion, British Pendulum skid testing and QUV weathering on every production batch.", href: "/about#lab", cta: "See our lab" },
            { icon: Globe2, title: "Export & OEM Supply", text: "Container-load exports, private-label drums and technical supervision for distributors across the GCC, Africa and Asia.", href: "/about#inquiry", cta: "Start an export inquiry" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <Link href={c.href} className="group flex h-full flex-col rounded-3xl border border-line bg-offwhite p-8 transition hover:-translate-y-1 hover:border-court hover:bg-white hover:shadow-xl">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-white transition group-hover:bg-terra"><c.icon size={22} /></span>
                <h3 className="mt-6 text-xl font-bold text-navy">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                <span className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-court">{c.cta} <ArrowUpRight size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactBand />
    </>
  );
}
