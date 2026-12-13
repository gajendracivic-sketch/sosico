"use client";

import { motion } from "framer-motion";
import { systems } from "@/lib/systems";

export default function LayerPositionMini({ systemId, layerIds }: { systemId: string; layerIds: string[] }) {
  const s = systems.find((x) => x.id === systemId);
  if (!s) return null;
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="font-heading text-sm font-bold text-navy">{s.name}</p>
      <p className="font-mono text-[11px] text-slate-500">{s.totalThickness}</p>
      <div className="mt-3 flex flex-col-reverse gap-[3px]">
        {s.layers.map((l, i) => {
          const hit = layerIds.includes(l.id);
          return (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: hit ? 14 : 0 }}
              transition={{ delay: i * 0.04, type: "spring", stiffness: 260, damping: 24 }}
              className={`flex items-center gap-3 rounded-md px-2 ${hit ? "ring-2 ring-terra" : ""}`}
              style={{ background: l.viz === "line" ? "#e2e8f0" : l.color, minHeight: `${Math.max(14, l.weight * 12)}px` }}
            >
              <span className={`truncate font-mono text-[10px] ${l.viz === "line" || l.color === "#c9b98a" ? "text-navy" : "text-white/85"}`}>
                {i === 0 ? "BASE" : String(i).padStart(2, "0")} · {l.name.replace(/^Layer \d+ — /, "")}
              </span>
              {hit && <span className="ml-auto shrink-0 rounded-full bg-terra px-2 py-0.5 font-mono text-[9px] font-bold text-white">THIS PRODUCT</span>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
