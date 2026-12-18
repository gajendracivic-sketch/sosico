"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Stethoscope } from "lucide-react";
import { useMemo, useState } from "react";

type Opt = { label: string; score: number };
type Q = { id: string; q: string; hint: string; opts: Opt[] };

/** Scores are "damage points": 0 = perfect. */
const questions: Q[] = [
  {
    id: "age",
    q: "When was the court last recoated?",
    hint: "Acrylic colour coats typically last 4 – 7 years outdoors in Indian conditions.",
    opts: [
      { label: "< 2 years", score: 0 },
      { label: "2 – 4 years", score: 1 },
      { label: "4 – 7 years", score: 2 },
      { label: "7+ years / never", score: 3 },
    ],
  },
  {
    id: "fade",
    q: "How faded is the colour?",
    hint: "Compare open court areas with protected edges near fences.",
    opts: [
      { label: "Bright & even", score: 0 },
      { label: "Slightly faded", score: 1 },
      { label: "Patchy / chalky", score: 2 },
      { label: "Base showing", score: 3 },
    ],
  },
  {
    id: "cracks",
    q: "Do you see cracks?",
    hint: "Hairline cracks are cosmetic; wide or moving cracks point to the base.",
    opts: [
      { label: "None", score: 0 },
      { label: "Hairline", score: 1 },
      { label: "Up to 3 mm", score: 2 },
      { label: "Wide / lifting", score: 4 },
    ],
  },
  {
    id: "pond",
    q: "Does water stand after rain (birdbaths)?",
    hint: "Water deeper than a 1-rupee coin after one hour of drainage needs levelling.",
    opts: [
      { label: "Drains fully", score: 0 },
      { label: "Small patches", score: 1 },
      { label: "Several areas", score: 2 },
      { label: "Large ponds", score: 3 },
    ],
  },
  {
    id: "wear",
    q: "Is the surface smooth or slippery in play zones?",
    hint: "Baselines and service boxes wear out first.",
    opts: [
      { label: "Even texture", score: 0 },
      { label: "Some smooth spots", score: 1 },
      { label: "Slippery patches", score: 2 },
      { label: "Bare / peeling", score: 3 },
    ],
  },
];

type Plan = { band: string; color: string; title: string; text: string; steps: { label: string; href: string }[] };

function plan(points: number, cracks: number, pond: number): Plan {
  if (cracks >= 4 || points >= 11)
    return {
      band: "Critical",
      color: "#c2410c",
      title: "Investigate the base before recoating",
      text: "Wide or lifting cracks usually come from the sub-base. Recoating alone will not last — inspect and repair the substrate, then rebuild the acrylic system.",
      steps: [
        { label: "Substrate inspection checklist", href: "/engineering#substrate" },
        { label: "SOSICO-Patch™ crack & level repair", href: "/products/acrylic-systems#sosico-patch" },
        { label: "Full 5- or 8-layer rebuild", href: "/systems" },
      ],
    };
  if (points >= 7 || pond >= 2)
    return {
      band: "Needs resurfacing",
      color: "#d97706",
      title: "Repair, resurface and recolour",
      text: "Fill cracks and birdbaths, apply a resurfacer coat to restore texture, then two colour coats and fresh lines.",
      steps: [
        { label: "SOSICO-Patch™ for cracks & birdbaths", href: "/products/acrylic-systems#sosico-patch" },
        { label: "SOSICO-Resurfacer™ — 1 coat", href: "/products/acrylic-systems#sosico-resurfacer" },
        { label: "SOSICO-Color Pro™ — 2 coats + Line", href: "/products/acrylic-systems#sosico-color-pro" },
      ],
    };
  if (points >= 3)
    return {
      band: "Due for recolour",
      color: "#4f8b2c",
      title: "Clean, recolour and re-line",
      text: "The structure is sound. Pressure-clean, spot-repair any hairline cracks, then two coats of colour and new line marking bring it back to match condition.",
      steps: [
        { label: "SOSICO-Color Pro™ — 2 coats", href: "/products/acrylic-systems#sosico-color-pro" },
        { label: "SOSICO-Line™ line marking", href: "/products/acrylic-systems#sosico-line" },
        { label: "Pick new colours in the visualiser", href: "/visualiser" },
      ],
    };
  return {
    band: "Healthy",
    color: "#15803d",
    title: "Keep it clean and check again next season",
    text: "Your court is in good shape. Regular cleaning, quick repair of small cracks and keeping drains clear will extend its life.",
    steps: [
      { label: "SOSICO-TopSeal™ protective coat", href: "/products/acrylic-systems#sosico-topseal" },
      { label: "Court colour visualiser for your next recoat", href: "/visualiser" },
    ],
  };
}

export default function CourtHealthCheck() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const done = questions.every((q) => answers[q.id] !== undefined);
  const max = questions.reduce((a, q) => a + Math.max(...q.opts.map((o) => o.score)), 0);
  const points = questions.reduce((a, q) => a + (answers[q.id] ?? 0), 0);
  const health = Math.round(100 - (points / max) * 100);
  const result = useMemo(() => plan(points, answers.cracks ?? 0, answers.pond ?? 0), [points, answers.cracks, answers.pond]);

  const summary = questions
    .map((q) => `${q.q} ${q.opts.find((o) => o.score === answers[q.id])?.label ?? "-"}`)
    .join(" | ");
  const inquiryHref = `/about?message=${encodeURIComponent(`Court Health Check: ${health}% (${result.band}). ${summary}`)}#inquiry`;

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,19,43,0.35)] lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6 p-6 sm:p-8">
        {questions.map((q, qi) => (
          <div key={q.id}>
            <p className="font-heading font-bold text-navy">
              <span className="mr-2 font-mono text-xs text-terra">0{qi + 1}</span>
              {q.q}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">{q.hint}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {q.opts.map((o) => {
                const on = answers[q.id] === o.score;
                return (
                  <button
                    key={o.label}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.score }))}
                    className={`rounded-xl border px-3 py-2.5 text-left text-sm transition ${on ? "border-navy bg-navy font-semibold text-white" : "border-line hover:border-court"}`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="relative flex flex-col bg-navy p-6 text-white sm:p-8">
        <div className="tech-grid-dark absolute inset-0" />
        <div className="relative flex flex-1 flex-col">
          <p className="eyebrow flex items-center gap-2 text-leaf"><Stethoscope size={14} /> Court health report</p>
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-6 flex flex-1 flex-col justify-center">
                <p className="font-heading text-2xl font-bold">Answer {questions.length - Object.keys(answers).length} more question{questions.length - Object.keys(answers).length === 1 ? "" : "s"}</p>
                <p className="mt-2 text-sm text-slate-300">Walk the court with this page open on your phone. You&apos;ll get a health score and a step-by-step SOSICO maintenance plan.</p>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full bg-leaf" animate={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }} />
                </div>
              </motion.div>
            ) : (
              <motion.div key="res" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex flex-1 flex-col">
                <div className="flex items-center gap-5">
                  <svg viewBox="0 0 100 100" className="h-28 w-28 shrink-0 -rotate-90">
                    <circle cx="50" cy="50" r="42" stroke="rgb(255 255 255 / 0.12)" strokeWidth="10" fill="none" />
                    <motion.circle
                      cx="50" cy="50" r="42" stroke={result.color} strokeWidth="10" fill="none" strokeLinecap="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: health / 100 }} transition={{ duration: 1 }}
                    />
                  </svg>
                  <div>
                    <p className="font-heading text-5xl font-extrabold">{health}%</p>
                    <p className="mt-1 inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ background: result.color }}>{result.band}</p>
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold">{result.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{result.text}</p>
                <ol className="mt-5 space-y-2">
                  {result.steps.map((s, i) => (
                    <li key={s.label}>
                      <Link href={s.href} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm transition hover:border-leaf">
                        <span className="font-mono text-xs text-leaf">{i + 1}</span>
                        <span className="flex-1">{s.label}</span>
                        <ArrowUpRight size={14} className="text-slate-400" />
                      </Link>
                    </li>
                  ))}
                </ol>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <Link href={inquiryHref} className="flex items-center gap-2 rounded-full bg-terra px-5 py-2.5 text-sm font-semibold transition hover:bg-terra-dark">
                    Get a quote for this plan <ArrowUpRight size={16} />
                  </Link>
                  <button onClick={() => setAnswers({})} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10">
                    <RotateCcw size={14} /> Start again
                  </button>
                </div>
                <p className="mt-4 text-[11px] text-slate-400">Indicative self-assessment for outdoor acrylic courts. A site inspection by our technical team confirms the final specification.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
