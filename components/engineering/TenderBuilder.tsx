"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardCopy, Download, FileSpreadsheet } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { buildTender } from "@/lib/tender";
import { courtPalettes, systems } from "@/lib/systems";
import { downloadText } from "@/lib/documents";

const defaultArea: Record<string, number> = { "acrylic-8": 670, "acrylic-5": 608, "track-13": 7600, "indoor-7-2": 612 };

export default function TenderBuilder() {
  const [systemId, setSystemId] = useState(systems[0].id);
  const [area, setArea] = useState(670);
  const [courts, setCourts] = useState(1);
  const [colour, setColour] = useState(courtPalettes[0].name);
  const [pace, setPace] = useState(3);
  const [substrate, setSubstrate] = useState<"concrete" | "asphalt">("concrete");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("system");
    if (id && systems.some((s) => s.id === id)) {
      // Deep link from /systems (?system=) — only readable after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSystemId(id);
      setArea(defaultArea[id]);
      if (id === "track-13") setSubstrate("asphalt");
    }
  }, []);

  const { text, boq } = useMemo(() => buildTender({ systemId, area, courts, colour, pace, substrate }), [systemId, area, courts, colour, pace, substrate]);
  const isAcrylic = systemId.startsWith("acrylic");

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const csv = boq.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");

  const field = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy outline-none focus:border-court";

  return (
    <div id="boq" className="grid scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,19,43,0.35)] lg:grid-cols-[360px_1fr]">
      <div className="min-w-0 space-y-5 border-b border-line bg-offwhite p-6 lg:border-b-0 lg:border-r">
        <div>
          <p className="eyebrow text-court">Step 1 · Surface</p>
          <div className="mt-2 grid gap-2">
            {systems.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setSystemId(s.id);
                  setArea(defaultArea[s.id]);
                  setSubstrate(s.id === "track-13" ? "asphalt" : "concrete");
                }}
                className={`rounded-xl border px-4 py-3 text-left transition ${systemId === s.id ? "border-court bg-white shadow-sm ring-4 ring-court/10" : "border-line bg-white/60 hover:border-slate-300"}`}
              >
                <span className="block text-sm font-semibold text-navy">{s.name}</span>
                <span className="block font-mono text-[11px] text-slate-500">{s.headlineStandard}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow text-court">Step 2 · Project</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <label className="text-xs text-slate-500">
              Area per court (m²)
              <input type="number" min={1} value={area} onChange={(e) => setArea(Math.max(0, Number(e.target.value)))} className={`mt-1 font-mono ${field}`} />
            </label>
            <label className="text-xs text-slate-500">
              No. of courts / areas
              <input type="number" min={1} value={courts} onChange={(e) => setCourts(Math.max(1, Number(e.target.value)))} className={`mt-1 font-mono ${field}`} />
            </label>
            <label className="col-span-2 text-xs text-slate-500">
              Sub-base
              <select value={substrate} onChange={(e) => setSubstrate(e.target.value as "concrete" | "asphalt")} className={`mt-1 ${field}`}>
                <option value="concrete">M25 concrete</option>
                <option value="asphalt">DBM / bituminous asphalt</option>
              </select>
            </label>
            <label className="col-span-2 text-xs text-slate-500">
              Colour scheme
              <select value={colour} onChange={(e) => setColour(e.target.value)} className={`mt-1 ${field}`}>
                {courtPalettes.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
                <option>Custom RAL (to be confirmed)</option>
              </select>
            </label>
          </div>
        </div>
        {isAcrylic && (
          <div>
            <div className="flex items-center justify-between">
              <p className="eyebrow text-court">Step 3 · ITF pace</p>
              <span className="font-mono text-sm font-semibold text-navy">Category {pace}</span>
            </div>
            <input type="range" min={1} max={5} value={pace} onChange={(e) => setPace(Number(e.target.value))} className="mt-3 w-full accent-terra" aria-label="ITF pace category" />
            <div className="flex justify-between font-mono text-[10px] text-slate-400">
              <span>1 SLOW</span>
              <span>3 MEDIUM</span>
              <span>5 FAST</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-heading text-lg font-bold text-navy">Generated tender specification</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={copy} className="flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-court">
              {copied ? <Check size={15} /> : <ClipboardCopy size={15} />} {copied ? "Copied" : "Copy spec"}
            </button>
            <button onClick={() => downloadText(`SOSICO-${systemId}-specification.txt`, text)} className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-court">
              <Download size={15} /> .txt
            </button>
            <button onClick={() => downloadText(`SOSICO-${systemId}-BOQ.csv`, csv, "text/csv")} className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-court">
              <FileSpreadsheet size={15} /> BOQ .csv
            </button>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.pre
            key={systemId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 max-h-[520px] flex-1 overflow-auto whitespace-pre-wrap rounded-2xl bg-navy p-5 font-mono text-[12px] leading-relaxed text-slate-200"
          >
            {text}
          </motion.pre>
        </AnimatePresence>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {boq[0].map((h) => (
                  <th key={h} className="border-b border-line py-2 pr-4 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {boq.slice(1).map((r) => (
                <tr key={r[0]} className="border-b border-line/70">
                  <td className="py-2.5 pr-4 font-mono">{r[0]}</td>
                  <td className="py-2.5 pr-4 text-slate-700">{r[1]}</td>
                  <td className="py-2.5 pr-4 font-mono">{r[2]}</td>
                  <td className="py-2.5 font-mono text-navy">{Number(r[3]).toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
