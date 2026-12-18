import Link from "next/link";
import { ArrowUpRight, HardHat, PencilRuler, Truck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const paths = [
  {
    icon: PencilRuler,
    who: "Architects & Consultants",
    text: "Specification clauses, layer cross-sections, TDS / SDS and performance data ready for your tender documents.",
    links: [
      { label: "Tender spec builder", href: "/engineering#boq" },
      { label: "Data sheet library", href: "/engineering#library" },
      { label: "Layer systems", href: "/systems" },
    ],
  },
  {
    icon: HardHat,
    who: "Contractors & Installers",
    text: "Coverage estimates, application guidance and dependable supply so your crews finish on time and on spec.",
    links: [
      { label: "Coverage estimator", href: "/#estimator" },
      { label: "Substrate checklist", href: "/engineering#substrate" },
      { label: "Court colour visualiser", href: "/visualiser" },
    ],
  },
  {
    icon: Truck,
    who: "Distributors & OEM Partners",
    text: "Container-load exports, private-label drums and marketing support for partners building sports-surface businesses.",
    links: [
      { label: "OEM & private label", href: "/about#oem" },
      { label: "Export logistics", href: "/about#oem" },
      { label: "Become a partner", href: "/about#inquiry" },
    ],
  },
];

export default function AudiencePaths() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 sm:py-28">
      <div className="tech-grid-dark absolute inset-0" />
      <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-terra/20 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading dark eyebrow="Built for the people who build courts" title="Find what you need, faster." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {paths.map((p, i) => (
            <Reveal key={p.who} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition hover:border-terra/60 hover:bg-white/[0.07]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-terra text-white"><p.icon size={22} /></span>
                <h3 className="mt-6 text-xl font-bold text-white">{p.who}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{p.text}</p>
                <ul className="mt-6 space-y-1 border-t border-white/10 pt-5">
                  {p.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="group flex items-center justify-between rounded-lg py-1.5 text-sm font-medium text-slate-200 hover:text-white">
                        {l.label} <ArrowUpRight size={15} className="text-leaf transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
