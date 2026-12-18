"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { systems } from "@/lib/systems";
import Photo from "@/components/ui/Photo";

const draw = (delay: number, duration = 1.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.2 } },
});

function CourtGeometry() {
  // Tennis court plan in metres ×10 (23.77 × 10.97), drawn in an isometric-ish perspective group.
  return (
    <svg viewBox="0 0 1200 800" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Athletic track lanes */}
      <g stroke="#4f8b2c" strokeOpacity="0.35" fill="none" strokeWidth="1.2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.path
            key={i}
            d={`M ${-100} ${640 + i * 22} C 300 ${520 + i * 22}, 700 ${520 + i * 22}, 1300 ${380 + i * 26}`}
            {...draw(0.4 + i * 0.12, 2.2)}
          />
        ))}
      </g>
      {/* Court outline in perspective */}
      <g transform="translate(620 120) skewX(-28) scale(1 0.62)" stroke="url(#fade)" strokeWidth="1.6" fill="none">
        <motion.rect x="0" y="0" width="548" height="1188" {...draw(0.2, 2)} transform="scale(0.85)" />
        <g transform="scale(0.85)">
          <motion.line x1="68.5" y1="0" x2="68.5" y2="1188" {...draw(0.6)} />
          <motion.line x1="479.5" y1="0" x2="479.5" y2="1188" {...draw(0.7)} />
          <motion.line x1="68.5" y1="270" x2="479.5" y2="270" {...draw(0.9)} />
          <motion.line x1="68.5" y1="918" x2="479.5" y2="918" {...draw(1.0)} />
          <motion.line x1="274" y1="270" x2="274" y2="918" {...draw(1.1)} />
          <motion.line x1="-30" y1="594" x2="578" y2="594" stroke="#4f8b2c" strokeOpacity="0.9" strokeWidth="2.4" {...draw(1.3, 1)} />
        </g>
      </g>
      {/* Dimension callouts */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }} fontFamily="var(--font-jetbrains)" fontSize="11" fill="#94a3b8">
        <text x="760" y="96">23.77 m × 10.97 m · ITF</text>
        <line x1="740" y1="100" x2="752" y2="100" stroke="#4f8b2c" />
        <text x="1010" y="720">SLOPE 1:100</text>
      </motion.g>
      {/* Scanning line */}
      <motion.rect
        x="0"
        width="1200"
        height="2"
        fill="#2f5bd1"
        opacity="0.35"
        initial={{ y: 0 }}
        animate={{ y: [0, 800] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

function ExplodedStack() {
  const layers = systems[0].layers;
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[440px] [perspective:1400px]">
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)]">
        {layers.map((l, i) => (
          <motion.div
            key={l.id}
            className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-md border border-white/20 shadow-2xl"
            style={{
              background:
                l.viz === "line"
                  ? "linear-gradient(90deg, transparent 46%, #f8fafc 46%, #f8fafc 54%, transparent 54%), linear-gradient(0deg, transparent 20%, #f8fafc 20%, #f8fafc 25%, transparent 25%)"
                  : l.color,
              opacity: l.viz === "line" ? 0.95 : 1,
            }}
            initial={{ z: i * 4, opacity: 0 }}
            animate={{ z: [i * 4, i * 26, i * 26, i * 4], opacity: 1 }}
            transition={{
              z: { duration: 6, times: [0, 0.35, 0.7, 1], repeat: Infinity, ease: "easeInOut", delay: 1 },
              opacity: { delay: 0.3 + i * 0.08 },
            }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute -bottom-16 left-0 right-0 grid grid-cols-2 gap-x-6 gap-y-1.5 font-mono text-[10px] text-slate-400">
        <p><span className="text-terra">08</span> COLOR PRO · 0.25 mm</p>
        <p><span className="text-terra">06–07</span> CUSHION FINE · 0.60 mm</p>
        <p><span className="text-terra">03–05</span> CUSHION COARSE · 1.50 mm</p>
        <p><span className="text-terra">01</span> PRIME · M25 SUB-BASE</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-navy text-white">
      <Photo name="hero" priority className="absolute inset-0" imgClassName="opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />
      <div className="tech-grid-dark absolute inset-0" />
      <CourtGeometry />
      <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-court/30 blur-[140px]" />

      <motion.div style={{ y, opacity: fade }} className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-36 sm:px-8 lg:min-h-[100svh] lg:grid-cols-[1.15fr_1fr] lg:pt-24">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow flex items-center gap-3 text-terra">
            <span className="h-px w-10 bg-terra" /> Rajasthan · India · Global Exports
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
          >
            Surface chemistry,
            <br />
            engineered to the
            <span className="relative ml-3 inline-block text-terra">
              millimetre.
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] bg-terra"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.1, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            SOSICO INDIA PVT. LTD. manufactures 100 % acrylic court systems, polyurethane track and indoor binders, and
            graded SBR / EPDM rubber — specified to ITF, World Athletics, FIBA and BWF performance criteria.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 flex flex-wrap gap-3">
            <Link href="/about#inquiry" className="group flex items-center gap-2 rounded-full bg-terra px-7 py-3.5 font-semibold shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
              Request a Quotation <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/systems" className="group flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold backdrop-blur transition hover:bg-white/10">
              Explore Layer Systems <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
            {[
              ["18", "SKUs across 3 divisions"],
              ["4", "Engineered layer systems"],
              ["800+", "Court & RAL shades"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-heading text-3xl font-extrabold">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-slate-400">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1.1 }} className="hidden lg:block">
          <ExplodedStack />
        </motion.div>
      </motion.div>
    </section>
  );
}
