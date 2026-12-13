"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

const Stroke = { stroke: "#0b132b", strokeWidth: 2, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Brookfield() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <rect x="40" y="8" width="40" height="26" rx="4" {...Stroke} />
      <text x="60" y="25" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="8" fill="#d94e34">cP</text>
      <line x1="60" y1="34" x2="60" y2="70" {...Stroke} />
      <rect x="35" y="56" width="50" height="38" rx="3" {...Stroke} fill="#1c3d8f" fillOpacity="0.12" />
      <motion.g style={{ originX: "60px", originY: "75px" }} animate={{ scaleX: [1, -1, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <rect x="52" y="70" width="16" height="9" rx="2" fill="#d94e34" />
      </motion.g>
    </svg>
  );
}

function Taber() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <ellipse cx="60" cy="72" rx="40" ry="12" {...Stroke} />
      <motion.ellipse cx="60" cy="70" rx="34" ry="9" fill="#1c3d8f" fillOpacity="0.15" stroke="#1c3d8f" strokeDasharray="4 4" animate={{ strokeDashoffset: [0, -32] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
      <rect x="28" y="44" width="12" height="22" rx="3" fill="#d94e34" />
      <rect x="80" y="44" width="12" height="22" rx="3" fill="#d94e34" />
      <line x1="34" y1="44" x2="34" y2="20" {...Stroke} />
      <line x1="86" y1="44" x2="86" y2="20" {...Stroke} />
      <line x1="30" y1="20" x2="90" y2="20" {...Stroke} />
    </svg>
  );
}

function Pendulum() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <line x1="20" y1="92" x2="100" y2="92" {...Stroke} />
      <line x1="60" y1="10" x2="60" y2="20" {...Stroke} />
      <path d="M30 22 A40 40 0 0 1 90 22" {...Stroke} strokeDasharray="2 3" />
      <motion.g style={{ originX: "60px", originY: "14px" }} animate={{ rotate: [38, -30, 38] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
        <line x1="60" y1="14" x2="60" y2="80" {...Stroke} />
        <rect x="52" y="78" width="16" height="10" rx="2" fill="#d94e34" />
      </motion.g>
      <circle cx="60" cy="14" r="4" fill="#0b132b" />
    </svg>
  );
}

function QUV() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <rect x="14" y="14" width="92" height="74" rx="6" {...Stroke} />
      {[30, 50, 70, 90].map((x, i) => (
        <motion.line key={x} x1={x} y1="22" x2={x} y2="50" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }} />
      ))}
      {[24, 44, 64, 84].map((x) => (
        <rect key={x} x={x} y="62" width="14" height="18" rx="2" fill="#1c3d8f" fillOpacity="0.5" />
      ))}
    </svg>
  );
}

function Tensile() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <line x1="25" y1="8" x2="25" y2="92" {...Stroke} />
      <line x1="95" y1="8" x2="95" y2="92" {...Stroke} />
      <rect x="45" y="70" width="30" height="12" rx="2" fill="#0b132b" />
      <motion.g animate={{ y: [0, -14, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
        <rect x="45" y="18" width="30" height="12" rx="2" fill="#0b132b" />
        <line x1="25" y1="24" x2="95" y2="24" {...Stroke} />
      </motion.g>
      <motion.rect x="55" width="10" rx="2" fill="#d94e34" animate={{ y: [30, 16, 30], height: [40, 54, 40] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />
    </svg>
  );
}

function Durometer() {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full">
      <rect x="15" y="78" width="90" height="12" rx="2" fill="#2b6cb0" fillOpacity="0.4" />
      <motion.g animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        <circle cx="60" cy="36" r="24" {...Stroke} />
        <motion.line x1="60" y1="36" x2="60" y2="18" stroke="#d94e34" strokeWidth="2.5" style={{ originX: "60px", originY: "36px" }} animate={{ rotate: [-60, 40, -60] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <line x1="60" y1="60" x2="60" y2="74" {...Stroke} />
      </motion.g>
    </svg>
  );
}

const instruments = [
  { name: "Brookfield Rotational Viscometer", std: "ASTM D2196", what: "Viscosity of every acrylic and PU batch at 25 °C before filling — guarantees squeegee and self-levelling behaviour on site.", Icon: Brookfield },
  { name: "Taber Abraser (CS-10 / CS-17)", std: "ASTM D4060", what: "Weight loss over 1,000 cycles to verify colour-coat and matte-coat wear resistance.", Icon: Taber },
  { name: "British Pendulum Skid Tester", std: "EN 13036-4", what: "Wet and dry slip resistance (BPN) of finished panels with the 4S rubber slider.", Icon: Pendulum },
  { name: "QUV Accelerated Weathering", std: "ASTM G154", what: "UVA-340 cycles to confirm ΔE colour stability and chalking resistance of pigments.", Icon: QUV },
  { name: "Universal Tensile Tester", std: "EN 12230 · ISO 37", what: "Tensile strength and elongation of cast PU, bound SBR mats and shock pads.", Icon: Tensile },
  { name: "Shore A Durometer", std: "ISO 868", what: "Hardness of PU wear layers and EPDM granules to keep spike and ball response consistent.", Icon: Durometer },
];

export default function LabInstruments() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {instruments.map((it, i) => (
        <Reveal key={it.name} delay={i * 0.06} className="group rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
          <div className="tech-grid h-32 rounded-2xl bg-offwhite p-3">
            <it.Icon />
          </div>
          <p className="mt-5 font-mono text-[11px] text-terra">{it.std}</p>
          <h3 className="mt-1 text-lg font-bold text-navy">{it.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.what}</p>
        </Reveal>
      ))}
    </div>
  );
}
