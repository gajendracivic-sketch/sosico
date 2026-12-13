"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import MaterialSwatch from "@/components/products/MaterialSwatch";
import { divisionMeta, productsByDivision, type DivisionCode } from "@/lib/products";

const codes: DivisionCode[] = ["A", "B", "C"];

export default function DivisionShowcase() {
  const [hover, setHover] = useState<DivisionCode | null>(null);
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {codes.map((code, idx) => {
        const meta = divisionMeta[code];
        const list = productsByDivision(code);
        const hero = list[code === "A" ? 5 : code === "B" ? 4 : 1];
        const active = hover === code;
        return (
          <motion.div
            key={code}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHover(code)}
            onMouseLeave={() => setHover(null)}
          >
            <Link href={meta.href} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(11,19,43,0.45)]">
              <div className="relative h-56 overflow-hidden">
                <motion.div className="absolute inset-0" animate={{ scale: active ? 1.08 : 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <MaterialSwatch kind={hero.swatch} color={hero.swatchColor} seed={`div-${code}`} active={active} className="h-full w-full" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-navy backdrop-blur">DIVISION {code}</div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-mono text-[11px] text-white/70">{list.length} products · {hero.name}</p>
                  <h3 className="mt-1 text-xl font-bold">{meta.title}</h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-slate-600">{meta.intro}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {list.map((p, i) => (
                    <motion.li
                      key={p.slug}
                      animate={{ backgroundColor: active ? "#0b132b" : "#f1f5f9", color: active ? "#ffffff" : "#0f172a" }}
                      transition={{ delay: active ? i * 0.035 : 0 }}
                      className="rounded-full px-2.5 py-1 text-[12px] font-medium"
                    >
                      {p.name}
                    </motion.li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-court">
                  View division catalogue <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
