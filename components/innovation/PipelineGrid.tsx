import { Cloud, Droplet, Footprints, Layers, Leaf, Moon, Palette, Recycle, ScrollText, ShieldCheck, Sprout, Sun } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { innovations, stageOrder, type Innovation } from "@/lib/innovation";

const icons: Record<Innovation["icon"], typeof Sun> = {
  sun: Sun,
  leaf: Leaf,
  recycle: Recycle,
  roll: ScrollText,
  droplet: Droplet,
  moon: Moon,
  shield: ShieldCheck,
  cloud: Cloud,
  track: Footprints,
  layers: Layers,
  turf: Sprout,
  palette: Palette,
};

export function StageBar({ stage }: { stage: Innovation["stage"] }) {
  const idx = stageOrder.indexOf(stage);
  return (
    <div>
      <div className="flex gap-1">
        {stageOrder.map((s, i) => (
          <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= idx ? "bg-terra" : "bg-line"}`} />
        ))}
      </div>
      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
        Stage: <span className="font-semibold text-terra">{stage}</span>
      </p>
    </div>
  );
}

export default function PipelineGrid({ limit }: { limit?: number }) {
  const list = limit ? innovations.slice(0, limit) : innovations;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {list.map((it, i) => {
        const Icon = icons[it.icon];
        return (
          <Reveal key={it.slug} delay={(i % 2) * 0.08}>
            <article id={it.slug} className="flex h-full scroll-mt-28 flex-col rounded-3xl border border-line bg-white p-7 transition hover:border-court hover:shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-leaf"><Icon size={22} /></span>
                <span className="rounded-full bg-amber-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">In development</span>
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-slate-500">{it.category}</p>
              <h3 className="mt-1 text-xl font-bold text-navy">{it.name}</h3>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-navy">The problem</dt>
                  <dd className="text-slate-600">{it.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Our approach</dt>
                  <dd className="text-slate-600">{it.solution}</dd>
                </div>
                <div className="rounded-xl bg-offwhite p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-court">India gap</dt>
                  <dd className="mt-0.5 text-slate-700">{it.indiaGap}</dd>
                </div>
              </dl>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {it.targets.map((t) => (
                  <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-slate-600">{t}</li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <StageBar stage={it.stage} />
                <p className="mt-3 text-[11px] text-slate-400">{it.sdg.join(" · ")}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
