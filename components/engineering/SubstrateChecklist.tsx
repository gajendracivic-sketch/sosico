"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";

const groups = [
  {
    title: "Slope & planarity",
    items: [
      { id: "slope", text: "Single-plane cross-fall 1:100 (≤ 1 %) confirmed with level/laser", ref: "ASBA / ITF guidance" },
      { id: "straight", text: "No deviation > 6 mm under 3 m straight-edge", ref: "ASTM F2157" },
      { id: "flood", text: "Flood test: no water deeper than 1.6 mm after 1 h", ref: "Birdbath check" },
    ],
  },
  {
    title: "Concrete curing & surface",
    items: [
      { id: "cure", text: "Concrete cured ≥ 28 days (asphalt ≥ 14 days)", ref: "IS 456" },
      { id: "grade", text: "Compressive strength M25 confirmed by cube tests", ref: "IS 516" },
      { id: "laitance", text: "Laitance, curing compound and oil removed; broom finish", ref: "ICRI CSP 2–3" },
      { id: "joints", text: "Saw-cut joints filled and bridged with reinforcing fabric", ref: "SOSICO-Patch™" },
      { id: "pulloff", text: "Pull-off test ≥ 1.5 MPa on primed patch", ref: "ASTM D4541" },
    ],
  },
  {
    title: "Moisture vapour",
    items: [
      { id: "sheet", text: "Plastic sheet test: no condensation after 16 h", ref: "ASTM D4263" },
      { id: "rh", text: "In-situ RH ≤ 75 % (PU systems) / ≤ 85 % (acrylic)", ref: "ASTM F2170" },
      { id: "dpm", text: "DPM / vapour barrier present below indoor slabs", ref: "EN 14904 install." },
    ],
  },
  {
    title: "Site conditions",
    items: [
      { id: "temp", text: "Air ≥ 10 °C and rising; surface ≤ 50 °C", ref: "Application window" },
      { id: "dew", text: "Surface temperature ≥ 3 °C above dew point", ref: "ISO 8502-4" },
      { id: "rain", text: "No rain forecast for 24 h after application", ref: "—" },
    ],
  },
];

const total = groups.reduce((s, g) => s + g.items.length, 0);

export default function SubstrateChecklist() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [length, setLength] = useState(36.6);
  const pct = done.size / total;
  const toggle = (id: string) =>
    setDone((d) => {
      const n = new Set(d);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <div id="substrate" className="grid scroll-mt-28 gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-heading font-bold text-navy">{g.title}</p>
            <ul className="mt-3 space-y-1">
              {g.items.map((it) => {
                const on = done.has(it.id);
                return (
                  <li key={it.id}>
                    <button onClick={() => toggle(it.id)} className={`flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition ${on ? "bg-green-50" : "hover:bg-slate-50"}`}>
                      <motion.span animate={{ scale: on ? [1, 1.25, 1] : 1 }} className="mt-0.5 shrink-0">
                        {on ? <CheckCircle2 size={18} className="text-green-600" /> : <Circle size={18} className="text-slate-300" />}
                      </motion.span>
                      <span>
                        <span className={`block text-sm ${on ? "text-slate-500 line-through decoration-green-600/40" : "text-carbon"}`}>{it.text}</span>
                        <span className="font-mono text-[10px] text-slate-400">{it.ref}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl bg-navy p-6 text-white">
          <p className="eyebrow text-slate-400">Readiness</p>
          <div className="relative mx-auto mt-4 h-36 w-36">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
              <motion.circle cx="50" cy="50" r="42" stroke={pct === 1 ? "#22c55e" : "#4f8b2c"} strokeWidth="8" fill="none" strokeLinecap="round" animate={{ pathLength: pct }} initial={{ pathLength: 0 }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <span className="font-heading text-3xl font-extrabold">{done.size}/{total}</span>
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-slate-300">{pct === 1 ? "Substrate approved for coating." : "Complete all checks before priming."}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="font-heading font-bold text-navy">1:100 fall calculator</p>
          <label className="mt-3 block text-xs text-slate-500">
            Court width across fall (m)
            <input type="number" value={length} min={0} step={0.1} onChange={(e) => setLength(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-line px-3 py-2 font-mono text-sm outline-none focus:border-court" />
          </label>
          <p className="mt-3 font-mono text-sm text-navy">
            Total fall: <span className="text-2xl font-bold text-terra">{(length * 10).toFixed(0)} mm</span>
          </p>
          <p className="text-xs text-slate-500">Max. 1 % = {(length * 10).toFixed(0)} mm over {length} m, single plane, side-to-side or end-to-end.</p>
        </div>
      </div>
    </div>
  );
}
