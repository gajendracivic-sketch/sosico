"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, FileText, Layers, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import MaterialSwatch from "./MaterialSwatch";
import DrumRender from "./DrumRender";
import LayerPositionMini from "./LayerPositionMini";
import { productsByDivision, type DivisionCode, type Product } from "@/lib/products";
import { systems } from "@/lib/systems";
import { downloadText, tdsText } from "@/lib/documents";

export default function ProductCatalogue({ division }: { division: DivisionCode }) {
  const all = productsByDivision(division);
  const [query, setQuery] = useState("");
  const [systemFilter, setSystemFilter] = useState<string | null>(null);
  const [open, setOpen] = useState<Product | null>(null);

  const usedSystems = useMemo(() => systems.filter((s) => all.some((p) => p.layerRefs.some((r) => r.systemId === s.id))), [all]);

  const list = all.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || [p.name, p.sku, p.category, p.chemistry].some((x) => x.toLowerCase().includes(q));
    const matchS = !systemFilter || p.layerRefs.some((r) => r.systemId === systemFilter);
    return matchQ && matchS;
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="sticky top-[72px] z-30 -mx-5 mb-10 border-b border-line bg-offwhite/85 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, SKU or chemistry"
              className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-court"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setSystemFilter(null)} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${!systemFilter ? "bg-navy text-white" : "bg-white text-slate-600 ring-1 ring-line"}`}>
              All ({all.length})
            </button>
            {usedSystems.map((s) => (
              <button key={s.id} onClick={() => setSystemFilter(s.id)} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${systemFilter === s.id ? "bg-navy text-white" : "bg-white text-slate-600 ring-1 ring-line"}`}>
                {s.short}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="py-16 text-center text-slate-500">No product matches “{query}”.</p>}

      <AnimatePresence>{open && <TdsDrawer product={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}

function ProductCard({ product: p, index, onOpen }: { product: Product; index: number; onOpen: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      id={p.slug}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex scroll-mt-44 flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(11,19,43,0.4)]"
    >
      <div className="relative h-52 overflow-hidden">
        <MaterialSwatch kind={p.swatch} color={p.swatchColor} seed={p.slug} active={hover} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/10 to-transparent" />
        <motion.div className="absolute -bottom-1 right-3 h-[200px] w-[174px]" animate={{ y: hover ? -6 : 0, rotate: hover ? -2 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
          <DrumRender product={p} className="h-full w-full drop-shadow-2xl" />
        </motion.div>
        <div className="absolute left-5 top-5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-navy">{p.sku}</span>
        </div>
        <p className="absolute bottom-5 left-5 max-w-[50%] font-mono text-[10px] uppercase leading-tight tracking-wider text-white/80">{p.chemistry}</p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy">{p.name}</h3>
        <p className="mt-1 text-sm font-medium text-court">{p.category}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.summary}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5">
          {(p.solids === "—"
            ? [
                [p.specs[0].label, p.specs[0].value],
                [p.specs[1].label, p.specs[1].value],
                ["Packaging", p.packaging],
                ["Mix ratio", p.mixRatio],
              ]
            : [
                ["Solids", p.solids],
                ["Viscosity", p.viscosity],
                ["Packaging", p.packaging],
                ["Mix ratio", p.mixRatio],
              ]
          ).map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{k}</dt>
              <dd className="mt-0.5 font-mono text-[12px] leading-snug text-navy">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 rounded-xl bg-offwhite p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Application</p>
          <p className="mt-0.5 text-[13px] text-slate-700">{p.application}</p>
          <p className="mt-1 font-mono text-[12px] text-court">{p.coverage}</p>
        </div>

        <button onClick={onOpen} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-navy py-3 text-sm font-semibold text-white transition hover:bg-court">
          <Layers size={16} /> View TDS & Layer Position
        </button>
      </div>
    </motion.article>
  );
}

function TdsDrawer({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const bySystem = p.layerRefs.reduce<Record<string, string[]>>((acc, r) => {
    (acc[r.systemId] ??= []).push(r.layerId);
    return acc;
  }, {});
  return (
    <>
      <motion.div className="fixed inset-0 z-[60] bg-navy/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={`${p.name} technical data`}
        className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-2xl flex-col overflow-hidden bg-offwhite shadow-2xl"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
      >
        <div className="relative shrink-0 overflow-hidden bg-navy p-6 text-white sm:p-8">
          <MaterialSwatch kind={p.swatch} color={p.swatchColor} seed={p.slug + "-d"} active className="absolute inset-0 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
          <button onClick={onClose} className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-2 hover:bg-white/20" aria-label="Close">
            <X size={20} />
          </button>
          <div className="relative">
            <p className="font-mono text-xs text-terra">{p.sku} · DIVISION {p.division}</p>
            <h2 className="mt-2 text-3xl font-extrabold">{p.name}</h2>
            <p className="mt-1 text-slate-300">{p.category}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => downloadText(`${p.slug}-TDS-summary.txt`, tdsText(p))} className="flex items-center gap-2 rounded-full bg-terra px-4 py-2 text-sm font-semibold hover:bg-terra-dark">
                <Download size={15} /> Download TDS summary
              </button>
              <Link href="/about#inquiry" className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                <FileText size={15} /> Request full TDS / SDS
              </Link>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto p-6 sm:p-8">
          <section>
            <p className="eyebrow text-court">Technical properties (typical @ 25 °C)</p>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {[
                  ["Chemistry", p.chemistry],
                  ...(p.solids === "—" ? [] : [["Solids", p.solids], ["Viscosity", p.viscosity]]),
                  ...p.specs.map((s) => [s.label, s.value]),
                  ["Mix ratio", p.mixRatio],
                  ["Coverage", p.coverage],
                  ["Application", p.application],
                  ["Cure", p.cure],
                  ["Packaging", p.packaging],
                  ["Standards", p.standards.join(" · ")],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-line">
                    <th className="w-40 py-2.5 pr-4 text-left align-top font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">{k}</th>
                    <td className="py-2.5 font-mono text-[13px] text-navy">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <p className="eyebrow text-court">Layer position in completed systems</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {Object.entries(bySystem).map(([sid, ids]) => (
                <div key={sid}>
                  <LayerPositionMini systemId={sid} layerIds={ids} />
                  <Link href={`/systems#${sid}`} onClick={onClose} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-court">
                    Open in 3D layer explorer <ArrowUpRight size={13} />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </motion.aside>
    </>
  );
}
