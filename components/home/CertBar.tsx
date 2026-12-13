"use client";

import { motion } from "framer-motion";
import { company } from "@/lib/company";

export default function CertBar() {
  const items = [...company.standards, ...company.standards];
  return (
    <section className="relative border-y border-line bg-white py-6" aria-label="Standards and certifications">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-5 sm:px-8">
        <p className="eyebrow hidden shrink-0 text-slate-500 md:block">Engineered to</p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <motion.div className="flex w-max gap-4" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }}>
            {items.map((s, i) => (
              <div key={i} className="flex shrink-0 items-center gap-3 rounded-xl border border-line bg-offwhite px-4 py-2.5">
                <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-navy px-2 font-mono text-[11px] font-semibold text-white">{s.code}</span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-navy">{s.label}</span>
                  <span className="block font-mono text-[11px] text-slate-500">{s.detail}</span>
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
