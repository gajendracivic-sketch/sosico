"use client";

import { motion } from "framer-motion";
import { Download, FileCode2, FileText, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { products, type DivisionCode } from "@/lib/products";
import { systems } from "@/lib/systems";
import { downloadText, systemDxf, tdsText } from "@/lib/documents";

export default function DocumentLibrary() {
  const [div, setDiv] = useState<DivisionCode | "ALL">("ALL");
  const list = products.filter((p) => div === "ALL" || p.division === div);
  return (
    <div id="library" className="scroll-mt-28 space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systems.map((s, i) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            onClick={() => downloadText(`SOSICO-${s.id}-cross-section.dxf`, systemDxf(s), "application/dxf")}
            className="group rounded-2xl border border-line bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-court hover:shadow-lg"
          >
            <FileCode2 size={22} className="text-court" />
            <p className="mt-3 font-heading font-bold text-navy">{s.short}</p>
            <p className="mt-1 text-xs text-slate-500">AutoCAD DXF cross-section · layer-separated</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-terra">
              <Download size={13} /> DOWNLOAD .DXF
            </span>
          </motion.button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
          <p className="font-heading font-bold text-navy">Technical Data Sheets & Safety Data</p>
          <div className="flex gap-1.5">
            {(["ALL", "A", "B", "C"] as const).map((d) => (
              <button key={d} onClick={() => setDiv(d)} className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold ${div === d ? "bg-navy text-white" : "bg-offwhite text-slate-600"}`}>
                {d === "ALL" ? "ALL" : `DIV ${d}`}
              </button>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-line">
          {list.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
              <span className="w-16 font-mono text-[11px] text-slate-400">{p.sku}</span>
              <span className="min-w-[200px] flex-1">
                <span className="block text-sm font-semibold text-navy">{p.name}</span>
                <span className="block text-xs text-slate-500">{p.category}</span>
              </span>
              <button onClick={() => downloadText(`${p.slug}-TDS-summary.txt`, tdsText(p))} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-navy hover:border-court">
                <FileText size={13} /> TDS
              </button>
              <Link href={`/about?product=${p.slug}#inquiry`} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-navy hover:border-court">
                <ShieldAlert size={13} /> Request SDS
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
