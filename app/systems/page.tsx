import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import InteractiveLayerExplorer from "@/components/InteractiveLayerExplorer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { systems } from "@/lib/systems";

export const metadata: Metadata = {
  title: "Sports Court & Track Layer Systems — Acrylic, PU, Sandwich Track",
  description:
    "Interactive cross-sections of SOSICO's 8-layer cushioned acrylic tennis court, 5-layer pickleball / basketball court, 13 mm sandwich running track and 7+2 mm indoor PU sports floor.",
  alternates: { canonical: "/systems" },
};

export default function SystemsPage() {
  return (
    <>
      <PageHero
        eyebrow="Systems & Layer Visualiser"
        title="Four engineered build-ups. Every layer accountable."
        intro="Select a system, then hover or click any layer to slide it out of the cross-section. Each layer opens a live technical animation, its SOSICO product, thickness, consumption and the test standard it is verified against."
      />

      <section className="relative -mt-8 bg-offwhite pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <InteractiveLayerExplorer />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="System comparison" title="Choose the build-up for the sport, the climate and the budget." />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[820px] border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="border-b border-line py-3 pr-6 font-medium">System</th>
                  <th className="border-b border-line py-3 pr-6 font-medium">Sports</th>
                  <th className="border-b border-line py-3 pr-6 font-medium">Thickness</th>
                  <th className="border-b border-line py-3 pr-6 font-medium">Layers</th>
                  <th className="border-b border-line py-3 pr-6 font-medium">Key performance</th>
                  <th className="border-b border-line py-3 font-medium" />
                </tr>
              </thead>
              <tbody>
                {systems.map((s) => (
                  <tr key={s.id} className="group">
                    <td className="border-b border-line py-5 pr-6">
                      <p className="font-heading font-bold text-navy">{s.name}</p>
                      <p className="mt-1 font-mono text-[11px] text-terra">{s.headlineStandard}</p>
                    </td>
                    <td className="border-b border-line py-5 pr-6 text-slate-600">{s.sports}</td>
                    <td className="border-b border-line py-5 pr-6 font-mono text-navy">{s.totalThickness}</td>
                    <td className="border-b border-line py-5 pr-6">
                      <div className="flex h-8 w-28 flex-col-reverse gap-[1.5px]">
                        {s.layers.filter((l) => l.viz !== "line").map((l) => (
                          <div key={l.id} style={{ background: l.color, flex: l.weight }} className="rounded-[1px]" />
                        ))}
                      </div>
                    </td>
                    <td className="border-b border-line py-5 pr-6 font-mono text-[12px] text-slate-700">
                      {s.performance.slice(0, 2).map((p) => (
                        <span key={p.label} className="block">{p.label}: {p.value}</span>
                      ))}
                    </td>
                    <td className="border-b border-line py-5 text-right">
                      <Link href={`/engineering?system=${s.id}#boq`} className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-court">
                        Tender spec <ArrowUpRight size={15} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Reveal className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              ["Compatibility by design", "Every layer in a SOSICO system is formulated and adhesion-tested against the layer below it, so warranty responsibility sits with one manufacturer."],
              ["Climate-tuned", "Pot life, open time and UV packages are tuned for 45 °C Indian and GCC summers as well as humid coastal monsoon conditions."],
              ["Site supervision", "Our application engineers support first installations for new distributors and verify thickness with calibrated depth gauges."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-line p-6">
                <p className="font-heading font-bold text-navy">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
