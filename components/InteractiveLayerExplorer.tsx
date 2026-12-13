"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, MousePointerClick, Palette } from "lucide-react";
import { useEffect, useState } from "react";
import LayerViz from "@/components/viz/LayerViz";
import { courtPalettes, systems, type CourtSystem, type Layer } from "@/lib/systems";
import { getProduct } from "@/lib/products";

const VB_W = 640;
const CX = 330;
const HW = 165; // half width of top face
const HH = 95; // half height of top face (isometric ratio)
const STACK_PX = 250;
const GAP = 7;
const LIFT = 30;
const SLIDE = 58;

function shade(hex: string, amt: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const c = (v: number) => Math.max(0, Math.min(255, v + amt));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

function isGranular(l: Layer) {
  return ["cushion-coarse", "cushion-fine", "sbr-base", "shockpad", "substrate", "cast-epdm"].includes(l.viz);
}

type SlabProps = {
  layer: Layer;
  index: number;
  yTop: number;
  h: number;
  active: boolean;
  dimmed: boolean;
  fill: string;
  surface: string;
  onSelect: () => void;
  onHover: () => void;
};

function Slab({ layer, index, yTop, h, active, dimmed, fill, surface, onSelect, onHover }: SlabProps) {
  const A = [CX, yTop - HH];
  const B = [CX + HW, yTop];
  const C = [CX, yTop + HH];
  const D = [CX - HW, yTop];
  const pts = (arr: number[][]) => arr.map((p) => p.join(",")).join(" ");
  const isLine = layer.viz === "line";
  const pid = `pat-${layer.id}`;

  return (
    <motion.g
      initial={false}
      animate={{ x: active ? SLIDE : 0, y: 0, opacity: dimmed ? 0.55 : 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      onClick={onSelect}
      onMouseEnter={onHover}
      style={{ cursor: "pointer" }}
      role="button"
      aria-label={`${layer.name}${layer.sku ? ` — ${layer.sku}` : ""}`}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect()}
    >
      <defs>
        <pattern id={pid} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r={layer.viz === "cushion-fine" ? 0.9 : 1.6} fill="#000" opacity="0.35" />
          <circle cx="6.5" cy="6" r={layer.viz === "cushion-fine" ? 0.7 : 1.2} fill="#fff" opacity="0.12" />
        </pattern>
      </defs>
      {isLine ? (
        <>
          <polygon points={pts([A, B, C, D])} fill={surface} opacity={0.18} stroke="#fff" strokeOpacity={0.5} strokeWidth={1} />
          {/* white court lines drawn on the top face */}
          <line x1={(A[0] + D[0]) / 2} y1={(A[1] + D[1]) / 2} x2={(B[0] + C[0]) / 2} y2={(B[1] + C[1]) / 2} stroke="#fff" strokeWidth={5} />
          <line x1={(A[0] * 3 + B[0]) / 4} y1={(A[1] * 3 + B[1]) / 4} x2={(D[0] * 3 + C[0]) / 4} y2={(D[1] * 3 + C[1]) / 4} stroke="#fff" strokeWidth={3} />
          <line x1={(A[0] + B[0] * 3) / 4} y1={(A[1] + B[1] * 3) / 4} x2={(D[0] + C[0] * 3) / 4} y2={(D[1] + C[1] * 3) / 4} stroke="#fff" strokeWidth={3} />
        </>
      ) : (
        <>
          {/* left face */}
          <polygon points={pts([D, C, [C[0], C[1] + h], [D[0], D[1] + h]])} fill={shade(fill, -28)} />
          {/* right face */}
          <polygon points={pts([C, B, [B[0], B[1] + h], [C[0], C[1] + h]])} fill={shade(fill, -48)} />
          {isGranular(layer) && (
            <>
              <polygon points={pts([D, C, [C[0], C[1] + h], [D[0], D[1] + h]])} fill={`url(#${pid})`} />
              <polygon points={pts([C, B, [B[0], B[1] + h], [C[0], C[1] + h]])} fill={`url(#${pid})`} />
            </>
          )}
          {/* top face */}
          <polygon points={pts([A, B, C, D])} fill={fill} />
          {isGranular(layer) && <polygon points={pts([A, B, C, D])} fill={`url(#${pid})`} />}
          <polygon points={pts([A, B, C, D])} fill="none" stroke="#fff" strokeOpacity={active ? 0.9 : 0.18} strokeWidth={active ? 1.6 : 1} />
        </>
      )}
      {active && (
        <motion.polygon
          points={pts([A, B, C, D])}
          fill="none"
          stroke="#d94e34"
          strokeWidth={2.5}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ filter: "drop-shadow(0 0 8px rgba(217,78,52,0.9))" }}
        />
      )}
      {/* index tick on the left */}
      <text x={D[0] - 14} y={D[1] + h / 2 + 4} textAnchor="end" fontFamily="var(--font-jetbrains)" fontSize="10" fill={active ? "#d94e34" : "#94a3b8"}>
        {index === 0 ? "BASE" : String(index).padStart(2, "0")}
      </text>
    </motion.g>
  );
}

export default function InteractiveLayerExplorer({ compact = false, initialSystem }: { compact?: boolean; initialSystem?: string }) {
  const [systemId, setSystemId] = useState(initialSystem ?? systems[0].id);
  const system: CourtSystem = systems.find((s) => s.id === systemId) ?? systems[0];
  const [activeId, setActiveId] = useState<string>(system.layers[system.layers.length - 2].id);
  const [locked, setLocked] = useState(false);
  const [paletteIdx, setPaletteIdx] = useState<number | null>(null);

  // Allow deep links like /systems#track-13
  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.replace("#", "");
      const s = systems.find((x) => x.id === id);
      if (s) {
        setSystemId(s.id);
        setActiveId(s.layers[s.layers.length - 2].id);
        setPaletteIdx(null);
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const selectSystem = (id: string) => {
    const s = systems.find((x) => x.id === id)!;
    setSystemId(id);
    setActiveId(s.layers[s.layers.length - 2].id);
    setLocked(false);
    setPaletteIdx(null);
  };

  const topColor = paletteIdx === null ? system.defaultTopColor : courtPalettes[paletteIdx].top;
  const tintFor = (l: Layer, i: number) => {
    if (!l.tintable) return l.color;
    // Multi-coat colour: lower coat slightly darker
    const tintables = system.layers.filter((x) => x.tintable);
    const pos = tintables.findIndex((x) => x.id === l.id);
    return pos < tintables.length - 1 && i >= 0 ? shade(topColor, -14) : topColor;
  };

  const geometry = (() => {
    const totalW = system.layers.reduce((s, l) => s + l.weight, 0);
    const k = STACK_PX / totalW;
    const baseY = 470;
    const activeIndex = system.layers.findIndex((l) => l.id === activeId);
    const out: { yTop: number; h: number }[] = [];
    system.layers.forEach((l, i) => {
      const h = l.viz === "line" ? 0 : Math.max(5, l.weight * k);
      if (i === 0) out.push({ yTop: baseY - h, h });
      else {
        const lift = activeIndex >= 0 && i === activeIndex + 1 ? LIFT : 0;
        out.push({ yTop: out[i - 1].yTop - GAP - h - lift, h });
      }
    });
    return out;
  })();

  const active = system.layers.find((l) => l.id === activeId) ?? system.layers[1];
  const activeIndex = system.layers.findIndex((l) => l.id === active.id);
  const product = active.productSlug ? getProduct(active.productSlug) : undefined;
  const surfaceForLine = topColor;


  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-navy text-white shadow-[0_50px_100px_-40px_rgba(11,19,43,0.8)]">
      {/* system tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 p-2" role="tablist" aria-label="Layer systems">
        {systems.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={s.id === systemId}
            onClick={() => selectSystem(s.id)}
            className={`relative shrink-0 rounded-2xl px-4 py-3 text-left transition ${s.id === systemId ? "text-white" : "text-slate-400 hover:text-white"}`}
          >
            {s.id === systemId && <motion.span layoutId={compact ? "sys-tab-c" : "sys-tab"} className="absolute inset-0 rounded-2xl bg-white/10" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
            <span className="relative block text-sm font-semibold">{s.short}</span>
            <span className="relative block font-mono text-[10px] text-slate-400">{s.sports}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* LEFT — isometric stack */}
        <div className="tech-grid-dark relative border-b border-white/10 lg:border-b-0 lg:border-r">
          <div className="flex items-start justify-between gap-4 p-6 pb-0">
            <div>
              <p className="eyebrow text-terra">{system.headlineStandard}</p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">{system.name}</h3>
              <p className="mt-1 font-mono text-xs text-slate-400">Total build-up {system.totalThickness}</p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-slate-300 sm:flex">
              <MousePointerClick size={13} /> {locked ? "Locked — click again to release" : "Hover or click a layer"}
            </span>
          </div>

          <svg viewBox={`0 0 ${VB_W} 610`} className="mx-auto block w-full max-w-[620px]">
            <defs>
              <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#2f5bd1" stopOpacity="0.45" />
                <stop offset="1" stopColor="#2f5bd1" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx={CX} cy={560} rx={260} ry={60} fill="url(#floorGlow)" />
            {system.layers.map((l, i) => (
              <Slab
                key={`${system.id}-${l.id}`}
                layer={l}
                index={i}
                yTop={geometry[i].yTop}
                h={geometry[i].h}
                active={l.id === active.id}
                dimmed={l.id !== active.id && locked}
                fill={tintFor(l, i)}
                surface={surfaceForLine}
                onSelect={() => {
                  if (locked && l.id === active.id) setLocked(false);
                  else {
                    setActiveId(l.id);
                    setLocked(true);
                  }
                }}
                onHover={() => !locked && setActiveId(l.id)}
              />
            ))}
            {/* animated callout badge */}
            <AnimatePresence mode="wait">
              <motion.g key={active.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                {(() => {
                  const g = geometry[activeIndex];
                  const ax = CX + SLIDE + HW;
                  const ay = g.yTop + g.h / 2;
                  const bx = Math.min(VB_W - 8, ax + 18);
                  return (
                    <>
                      <circle cx={ax} cy={ay} r={4} fill="#d94e34" />
                      <motion.circle cx={ax} cy={ay} r={4} fill="none" stroke="#d94e34" initial={{ r: 4, opacity: 1 }} animate={{ r: 16, opacity: 0 }} transition={{ duration: 1.3, repeat: Infinity }} />
                      <line x1={ax} y1={ay} x2={bx} y2={ay - 34} stroke="#d94e34" strokeWidth={1.2} />
                      <g transform={`translate(${Math.min(bx - 150, VB_W - 160)} ${ay - 62})`}>
                        <rect width="150" height="26" rx="13" fill="#d94e34" />
                        <text x="75" y="17" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="11" fontWeight="600" fill="#fff">
                          {active.thickness.length > 18 ? active.thickness.slice(0, 18) : active.thickness}
                        </text>
                      </g>
                    </>
                  );
                })()}
              </motion.g>
            </AnimatePresence>
          </svg>

          {/* accessible layer list */}
          <ol className="grid gap-1 p-4 pt-0 sm:grid-cols-2">
            {[...system.layers].reverse().map((l) => {
              const i = system.layers.indexOf(l);
              return (
                <li key={l.id}>
                  <button
                    onClick={() => {
                      setActiveId(l.id);
                      setLocked(true);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition ${l.id === active.id ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}
                  >
                    <span className="h-3 w-3 shrink-0 rounded-sm border border-white/20" style={{ background: tintFor(l, i) }} />
                    <span className="truncate">{l.name.replace(/^Layer \d+ — /, "")}</span>
                    <span className="ml-auto shrink-0 font-mono text-[10px] text-slate-500">{i === 0 ? "BASE" : String(i).padStart(2, "0")}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* RIGHT — inspection panel */}
        <div className="flex min-w-0 flex-col p-6">
          <div className="flex items-center gap-2 text-slate-400">
            <Layers size={15} />
            <span className="eyebrow">Inspection panel · Layer {activeIndex === 0 ? "base" : String(activeIndex).padStart(2, "0")} / {String(system.layers.length - 1).padStart(2, "0")}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={system.id + active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="mt-4">
              <h4 className="text-xl font-bold leading-snug sm:text-2xl">{active.name}</h4>
              <p className="mt-1 text-sm text-slate-400">{active.role}</p>
              <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-white/10">
                <LayerViz kind={active.viz} color={tintFor(active, activeIndex)} surfaceColor={surfaceForLine} />
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 text-sm">
                {[
                  ["SOSICO product", active.sku ?? "Civil works by contractor"],
                  ["Thickness", active.thickness],
                  ["Consumption", active.consumption],
                  ["Test standard", active.standard],
                ].map(([k, v]) => (
                  <div key={k} className="bg-navy-2 p-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{k}</dt>
                    <dd className={`mt-1 font-mono text-[13px] ${k === "SOSICO product" ? "font-semibold text-terra" : "text-white"}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{active.detail}</p>
              {product && (
                <Link
                  href={`/products/${product.division === "A" ? "acrylic-systems" : product.division === "B" ? "polyurethane-systems" : "rubber-granules-rolls"}#${product.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-terra decoration-2 underline-offset-4 hover:text-terra"
                >
                  {product.name} technical data <ArrowUpRight size={15} />
                </Link>
              )}
            </motion.div>
          </AnimatePresence>

          {!compact && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="eyebrow text-slate-400">System performance targets</p>
              <dl className="mt-3 divide-y divide-white/10 text-sm">
                {system.performance.map((p) => (
                  <div key={p.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-slate-300">{p.label}</dt>
                    <dd className="text-right font-mono text-[13px]">
                      {p.value} <span className="block text-[10px] text-slate-500">{p.method}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Live court colour visualizer */}
      <div className="border-t border-white/10 p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Palette size={16} className="text-terra" /> Live Court Colour Visualiser
          </p>
          <div className="flex flex-wrap gap-2">
            {courtPalettes.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setPaletteIdx(i)}
                title={p.note}
                className={`group flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs transition ${paletteIdx === i ? "border-terra bg-white/10" : "border-white/15 hover:border-white/40"}`}
              >
                <span className="flex overflow-hidden rounded-full">
                  <span className="h-5 w-5" style={{ background: p.top }} />
                  <span className="h-5 w-3" style={{ background: p.surround }} />
                </span>
                {p.name}
              </button>
            ))}
            {paletteIdx !== null && (
              <button onClick={() => setPaletteIdx(null)} className="rounded-full px-3 text-xs text-slate-400 underline">
                Reset
              </button>
            )}
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-500">Recolours the playing-surface layers of the stack in real time. 800+ RAL and custom court shades available on request.</p>
      </div>
    </div>
  );
}
