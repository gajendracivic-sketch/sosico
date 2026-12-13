"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Copy, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { courtPresets, estimate, estimatorSystems } from "@/lib/estimator";

const fmt = (n: number, d = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: d, minimumFractionDigits: d });

export default function CoverageEstimator() {
  const [mode, setMode] = useState<"area" | "dims">("dims");
  const [length, setLength] = useState(36.6);
  const [width, setWidth] = useState(18.3);
  const [areaInput, setAreaInput] = useState(670);
  const [systemId, setSystemId] = useState(estimatorSystems[0].id);
  const [waste, setWaste] = useState(5);
  const [copied, setCopied] = useState(false);

  const area = mode === "dims" ? Math.max(0, length * width) : Math.max(0, areaInput);
  const rows = useMemo(() => estimate(systemId, area, waste), [systemId, area, waste]);
  const sys = estimatorSystems.find((s) => s.id === systemId)!;
  const totalKg = rows.reduce((s, r) => s + r.kg, 0);

  const copy = async () => {
    const text = [
      `SOSICO INDIA — Material Estimate`,
      `System: ${sys.label} (${sys.note})`,
      `Area: ${fmt(area, 1)} m² · Wastage: ${waste} %`,
      "",
      ...rows.map((r) => `${r.product.padEnd(24)} ${r.label.padEnd(44)} ${r.kg ? fmt(r.kg, 0) + " kg" : ""}  →  ${r.packs}`),
      "",
      `Estimated total chemical/granule weight: ${fmt(totalKg, 0)} kg`,
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const inputCls = "w-full rounded-xl border border-line bg-white px-4 py-3 font-mono text-[15px] text-navy outline-none transition focus:border-court focus:ring-4 focus:ring-court/10";

  return (
    <div id="estimator" className="grid scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,19,43,0.35)] lg:grid-cols-[400px_1fr]">
      <div className="min-w-0 space-y-6 border-b border-line bg-offwhite p-6 sm:p-8 lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white"><Calculator size={20} /></span>
          <div>
            <p className="font-heading text-lg font-bold text-navy">Court Material Estimator</p>
            <p className="font-mono text-[11px] text-slate-500">kg · litres · drums · bags</p>
          </div>
        </div>

        <div>
          <label className="eyebrow text-slate-500">System</label>
          <div className="mt-2 grid gap-2">
            {estimatorSystems.map((s) => (
              <button
                key={s.id}
                onClick={() => setSystemId(s.id)}
                className={`relative rounded-xl border px-4 py-3 text-left transition ${systemId === s.id ? "border-court bg-white shadow-sm" : "border-line bg-white/60 hover:border-slate-300"}`}
              >
                {systemId === s.id && <motion.span layoutId="est-active" className="absolute inset-y-2 left-0 w-1 rounded-r bg-terra" />}
                <span className="block text-sm font-semibold text-navy">{s.label}</span>
                <span className="block text-xs text-slate-500">{s.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="eyebrow text-slate-500">Court area</label>
            <div className="flex rounded-full bg-slate-200/70 p-0.5 text-xs font-semibold">
              {(["dims", "area"] as const).map((m) => (
                <button key={m} onClick={() => setMode(m)} className={`rounded-full px-3 py-1 ${mode === m ? "bg-white text-navy shadow" : "text-slate-500"}`}>
                  {m === "dims" ? "L × W" : "m²"}
                </button>
              ))}
            </div>
          </div>
          {mode === "dims" ? (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div>
                <input type="number" min={0} step={0.1} value={length} onChange={(e) => setLength(parseFloat(e.target.value) || 0)} className={inputCls} aria-label="Length in metres" />
                <p className="mt-1 text-[11px] text-slate-500">Length (m)</p>
              </div>
              <div>
                <input type="number" min={0} step={0.1} value={width} onChange={(e) => setWidth(parseFloat(e.target.value) || 0)} className={inputCls} aria-label="Width in metres" />
                <p className="mt-1 text-[11px] text-slate-500">Width (m)</p>
              </div>
            </div>
          ) : (
            <input type="number" min={0} value={areaInput} onChange={(e) => setAreaInput(parseFloat(e.target.value) || 0)} className={`mt-2 ${inputCls}`} aria-label="Area in square metres" />
          )}
          <select
            className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-slate-600"
            value=""
            onChange={(e) => {
              const p = courtPresets[Number(e.target.value)];
              if (p) {
                setMode("area");
                setAreaInput(p.area);
              }
            }}
            aria-label="Court presets"
          >
            <option value="">Load a standard court preset…</option>
            {courtPresets.map((p, i) => (
              <option key={p.label} value={i}>{p.label} · {p.area} m²</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="eyebrow text-slate-500">Wastage allowance</label>
            <span className="font-mono text-sm font-semibold text-navy">{waste} %</span>
          </div>
          <input type="range" min={0} max={15} value={waste} onChange={(e) => setWaste(Number(e.target.value))} className="mt-3 w-full accent-terra" aria-label="Wastage percent" />
        </div>
      </div>

      <div className="min-w-0 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-court">Bill of materials</p>
            <p className="mt-2 font-heading text-4xl font-extrabold text-navy">
              {fmt(area, 1)} <span className="text-xl font-semibold text-slate-400">m²</span>
            </p>
          </div>
          <button onClick={copy} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy transition hover:border-court">
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />} {copied ? "Copied" : "Copy BOM"}
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4 font-medium">Product</th>
                <th className="py-3 pr-4 font-medium">Application</th>
                <th className="py-3 pr-4 text-right font-medium">Quantity</th>
                <th className="py-3 text-right font-medium">Packaging</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {rows.map((r, i) => (
                  <motion.tr
                    key={systemId + r.label}
                    layout
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-line/70"
                  >
                    <td className="py-3.5 pr-4 font-semibold text-navy">{r.product}</td>
                    <td className="py-3.5 pr-4 text-slate-600">{r.label}</td>
                    <td className="py-3.5 pr-4 text-right font-mono text-navy">
                      {r.kg ? `${fmt(r.kg)} kg` : "—"}
                      {r.litres ? <span className="block text-[11px] text-slate-400">{fmt(r.litres)} L</span> : null}
                    </td>
                    <td className="py-3.5 text-right font-mono text-[13px] text-court">{r.packs}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-5 text-white">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Estimated shipment weight</p>
            <p className="font-heading text-2xl font-bold">{fmt(totalKg)} kg <span className="text-sm font-normal text-slate-400">≈ {fmt(totalKg / 1000, 2)} t</span></p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-slate-400">
            Concentrate quantities at typical spread rates. Final quantities depend on substrate porosity, texture and site temperature — confirm with SOSICO technical services.
          </p>
        </div>
      </div>
    </div>
  );
}
