"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Download, RotateCcw, Send, Shuffle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

/* ─────────────────────────── Palette ─────────────────────────── */

export const courtShades = [
  { code: "SC-101", name: "Tournament Blue", hex: "#1d5fb8" },
  { code: "SC-102", name: "Deep Navy", hex: "#1b2d5c" },
  { code: "SC-103", name: "Sky Blue", hex: "#4a9bd8" },
  { code: "SC-104", name: "Court Green", hex: "#2f7a45" },
  { code: "SC-105", name: "Forest Green", hex: "#1f5235" },
  { code: "SC-106", name: "SOSICO Lime", hex: "#7cb342" },
  { code: "SC-107", name: "Teal", hex: "#1e8a8a" },
  { code: "SC-108", name: "Clay Red", hex: "#c4572f" },
  { code: "SC-109", name: "Brick Red", hex: "#9c3b2a" },
  { code: "SC-110", name: "Sunset Orange", hex: "#e07a2e" },
  { code: "SC-111", name: "Royal Purple", hex: "#5b3f99" },
  { code: "SC-112", name: "Sand Beige", hex: "#c9b48a" },
  { code: "SC-113", name: "Slate Grey", hex: "#6b7684" },
  { code: "SC-114", name: "Charcoal", hex: "#33383f" },
  { code: "SC-115", name: "Line White", hex: "#f8fafc" },
  { code: "SC-116", name: "Line Yellow", hex: "#f5c518" },
] as const;

type Hex = string;
const shadeName = (hex: Hex) => courtShades.find((s) => s.hex === hex);

/* ─────────────────────────── Courts ─────────────────────────── */

type ZoneKey = "surround" | "court" | "accent" | "lines";
type SportKey = "tennis" | "pickleball" | "basketball" | "badminton";

type CourtDef = {
  label: string;
  /** Overall plot in metres (x = length) */
  plot: [number, number];
  /** Playing court in metres */
  court: [number, number];
  accentLabel?: string;
  defaults: Record<ZoneKey, Hex>;
  presets: { name: string; colors: Record<ZoneKey, Hex> }[];
};

const courts: Record<SportKey, CourtDef> = {
  tennis: {
    label: "Tennis",
    plot: [36.57, 18.29],
    court: [23.77, 10.97],
    defaults: { surround: "#2f7a45", court: "#1d5fb8", accent: "#1d5fb8", lines: "#f8fafc" },
    presets: [
      { name: "Blue / Green", colors: { surround: "#2f7a45", court: "#1d5fb8", accent: "#1d5fb8", lines: "#f8fafc" } },
      { name: "Navy Pro", colors: { surround: "#1b2d5c", court: "#1d5fb8", accent: "#1d5fb8", lines: "#f8fafc" } },
      { name: "Clay Look", colors: { surround: "#9c3b2a", court: "#c4572f", accent: "#c4572f", lines: "#f8fafc" } },
      { name: "Green / Green", colors: { surround: "#1f5235", court: "#2f7a45", accent: "#2f7a45", lines: "#f8fafc" } },
    ],
  },
  pickleball: {
    label: "Pickleball",
    plot: [18.29, 9.14],
    court: [13.41, 6.1],
    accentLabel: "Kitchen (NVZ)",
    defaults: { surround: "#1b2d5c", court: "#1d5fb8", accent: "#7cb342", lines: "#f8fafc" },
    presets: [
      { name: "SOSICO Signature", colors: { surround: "#1b2d5c", court: "#1d5fb8", accent: "#7cb342", lines: "#f8fafc" } },
      { name: "Purple Kitchen", colors: { surround: "#2f7a45", court: "#1d5fb8", accent: "#5b3f99", lines: "#f8fafc" } },
      { name: "Sunset", colors: { surround: "#33383f", court: "#e07a2e", accent: "#1b2d5c", lines: "#f8fafc" } },
      { name: "Teal Club", colors: { surround: "#1f5235", court: "#1e8a8a", accent: "#4a9bd8", lines: "#f8fafc" } },
    ],
  },
  basketball: {
    label: "Basketball",
    plot: [32, 19],
    court: [28, 15],
    accentLabel: "Key & centre circle",
    defaults: { surround: "#1b2d5c", court: "#c4572f", accent: "#1d5fb8", lines: "#f8fafc" },
    presets: [
      { name: "Street Classic", colors: { surround: "#1b2d5c", court: "#c4572f", accent: "#1d5fb8", lines: "#f8fafc" } },
      { name: "Green Arena", colors: { surround: "#1f5235", court: "#2f7a45", accent: "#7cb342", lines: "#f8fafc" } },
      { name: "Royal", colors: { surround: "#33383f", court: "#5b3f99", accent: "#f5c518", lines: "#f8fafc" } },
      { name: "Sky", colors: { surround: "#1b2d5c", court: "#4a9bd8", accent: "#1d5fb8", lines: "#f8fafc" } },
    ],
  },
  badminton: {
    label: "Badminton (indoor PU)",
    plot: [17.4, 10],
    court: [13.4, 6.1],
    defaults: { surround: "#1f5235", court: "#2f7a45", accent: "#2f7a45", lines: "#f8fafc" },
    presets: [
      { name: "Tournament Green", colors: { surround: "#1f5235", court: "#2f7a45", accent: "#2f7a45", lines: "#f8fafc" } },
      { name: "Blue Hall", colors: { surround: "#1b2d5c", court: "#1d5fb8", accent: "#1d5fb8", lines: "#f8fafc" } },
      { name: "Grey / Green", colors: { surround: "#6b7684", court: "#2f7a45", accent: "#2f7a45", lines: "#f8fafc" } },
      { name: "Red Hall", colors: { surround: "#33383f", court: "#9c3b2a", accent: "#9c3b2a", lines: "#f8fafc" } },
    ],
  },
};

const S = 30; // px per metre in the SVG

function CourtSvg({ sport, c, svgRef }: { sport: SportKey; c: Record<ZoneKey, Hex>; svgRef: React.RefObject<SVGSVGElement | null> }) {
  const def = courts[sport];
  const [PW, PH] = def.plot.map((v) => v * S);
  const [CW, CH] = def.court.map((v) => v * S);
  const ox = (PW - CW) / 2;
  const oy = (PH - CH) / 2;
  const lw = 0.05 * S; // 50 mm lines
  const L = (x1: number, y1: number, x2: number, y2: number) => (
    <line x1={ox + x1 * S} y1={oy + y1 * S} x2={ox + x2 * S} y2={oy + y2 * S} />
  );
  const [cl, cw] = def.court;

  let accent: React.ReactNode = null;
  let lines: React.ReactNode = null;

  if (sport === "tennis") {
    const alley = 1.37;
    const svc = 6.4;
    lines = (
      <>
        <rect x={ox} y={oy} width={CW} height={CH} fill="none" />
        {L(0, alley, cl, alley)}
        {L(0, cw - alley, cl, cw - alley)}
        {L(cl / 2 - svc, alley, cl / 2 - svc, cw - alley)}
        {L(cl / 2 + svc, alley, cl / 2 + svc, cw - alley)}
        {L(cl / 2 - svc, cw / 2, cl / 2 + svc, cw / 2)}
        {L(0, cw / 2, 0.1, cw / 2)}
        {L(cl - 0.1, cw / 2, cl, cw / 2)}
      </>
    );
  } else if (sport === "pickleball") {
    const k = 2.13;
    accent = <rect x={ox + (cl / 2 - k) * S} y={oy} width={2 * k * S} height={CH} fill={c.accent} />;
    lines = (
      <>
        <rect x={ox} y={oy} width={CW} height={CH} fill="none" />
        {L(cl / 2 - k, 0, cl / 2 - k, cw)}
        {L(cl / 2 + k, 0, cl / 2 + k, cw)}
        {L(0, cw / 2, cl / 2 - k, cw / 2)}
        {L(cl / 2 + k, cw / 2, cl, cw / 2)}
      </>
    );
  } else if (sport === "basketball") {
    const keyW = 4.9;
    const keyD = 5.8;
    const bx = 1.575;
    const r3 = 6.75;
    const side = 0.9;
    const dy = cw / 2 - side;
    const dx = Math.sqrt(r3 * r3 - dy * dy);
    const arc = (left: boolean) => {
      const x0 = left ? 0 : cl;
      const sgn = left ? 1 : -1;
      const cx = x0 + sgn * bx;
      return `M ${ox + x0 * S} ${oy + side * S} L ${ox + (cx + sgn * dx) * S} ${oy + side * S} A ${r3 * S} ${r3 * S} 0 0 ${left ? 1 : 0} ${ox + (cx + sgn * dx) * S} ${oy + (cw - side) * S} L ${ox + x0 * S} ${oy + (cw - side) * S}`;
    };
    accent = (
      <g fill={c.accent}>
        <rect x={ox} y={oy + (cw / 2 - keyW / 2) * S} width={keyD * S} height={keyW * S} />
        <rect x={ox + (cl - keyD) * S} y={oy + (cw / 2 - keyW / 2) * S} width={keyD * S} height={keyW * S} />
        <circle cx={ox + (cl / 2) * S} cy={oy + (cw / 2) * S} r={1.8 * S} />
      </g>
    );
    lines = (
      <>
        <rect x={ox} y={oy} width={CW} height={CH} fill="none" />
        {L(cl / 2, 0, cl / 2, cw)}
        <circle cx={ox + (cl / 2) * S} cy={oy + (cw / 2) * S} r={1.8 * S} fill="none" />
        <rect x={ox} y={oy + (cw / 2 - keyW / 2) * S} width={keyD * S} height={keyW * S} fill="none" />
        <rect x={ox + (cl - keyD) * S} y={oy + (cw / 2 - keyW / 2) * S} width={keyD * S} height={keyW * S} fill="none" />
        <circle cx={ox + keyD * S} cy={oy + (cw / 2) * S} r={1.8 * S} fill="none" />
        <circle cx={ox + (cl - keyD) * S} cy={oy + (cw / 2) * S} r={1.8 * S} fill="none" />
        <path d={arc(true)} fill="none" />
        <path d={arc(false)} fill="none" />
      </>
    );
  } else {
    const ss = 1.98;
    const ls = 0.76;
    const si = 0.46;
    lines = (
      <>
        <rect x={ox} y={oy} width={CW} height={CH} fill="none" />
        {L(0, si, cl, si)}
        {L(0, cw - si, cl, cw - si)}
        {L(cl / 2 - ss, 0, cl / 2 - ss, cw)}
        {L(cl / 2 + ss, 0, cl / 2 + ss, cw)}
        {L(ls, 0, ls, cw)}
        {L(cl - ls, 0, cl - ls, cw)}
        {L(0, cw / 2, cl / 2 - ss, cw / 2)}
        {L(cl / 2 + ss, cw / 2, cl, cw / 2)}
      </>
    );
  }

  const net = sport === "basketball" ? null : (
    <line x1={ox + (cl / 2) * S} y1={oy - 0.6 * S} x2={ox + (cl / 2) * S} y2={oy + CH + 0.6 * S} stroke="#0b132b" strokeOpacity={0.55} strokeWidth={0.08 * S} strokeDasharray={`${0.15 * S} ${0.1 * S}`} />
  );

  return (
    <svg ref={svgRef} viewBox={`0 0 ${PW} ${PH}`} className="h-auto w-full" role="img" aria-label={`${def.label} court colour layout`}>
      <defs>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <motion.rect width={PW} height={PH} animate={{ fill: c.surround }} transition={{ duration: 0.4 }} />
      <motion.rect x={ox} y={oy} width={CW} height={CH} animate={{ fill: c.court }} transition={{ duration: 0.4 }} />
      {accent}
      <rect width={PW} height={PH} filter="url(#grain)" fill="#000" />
      <g stroke={c.lines} strokeWidth={lw} strokeLinecap="square">{lines}</g>
      {net}
    </svg>
  );
}

/* ─────────────────────────── Main ─────────────────────────── */

const sportKeys = Object.keys(courts) as SportKey[];

export default function CourtVisualiser({ compact = false }: { compact?: boolean }) {
  const [sport, setSport] = useState<SportKey>("pickleball");
  const [colors, setColors] = useState<Record<ZoneKey, Hex>>(courts.pickleball.defaults);
  const [zone, setZone] = useState<ZoneKey>("court");
  const svgRef = useRef<SVGSVGElement>(null);

  // Allow deep links like /visualiser?sport=tennis
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("sport") as SportKey | null;
    if (q && q in courts) {
      // URL is only readable after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSport(q);
      setColors(courts[q].defaults);
    }
  }, []);

  const def = courts[sport];
  const zones: { key: ZoneKey; label: string }[] = useMemo(
    () => [
      { key: "court", label: "Playing court" },
      ...(def.accentLabel ? [{ key: "accent" as ZoneKey, label: def.accentLabel }] : []),
      { key: "surround", label: "Surround" },
      { key: "lines", label: "Lines" },
    ],
    [def.accentLabel],
  );

  const pickSport = (s: SportKey) => {
    setSport(s);
    setColors(courts[s].defaults);
    setZone("court");
  };

  const spec = zones.map((z) => `${z.label}: ${shadeName(colors[z.key])?.name ?? colors[z.key]} (${shadeName(colors[z.key])?.code ?? "custom"})`).join(" · ");
  const inquiryHref = `/about?message=${encodeURIComponent(`${def.label} court colour scheme — ${spec}`)}#inquiry`;

  const download = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const vb = svg.viewBox.baseVal;
    img.onload = () => {
      const scale = 2;
      const pad = 40;
      const canvas = document.createElement("canvas");
      canvas.width = vb.width * scale;
      canvas.height = vb.height * scale + pad * 2;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, vb.width * scale, vb.height * scale);
      ctx.fillStyle = "#1b2d5c";
      ctx.font = "600 22px sans-serif";
      ctx.fillText(`SOSICO Sports Flooring · ${def.label} court`, 24, vb.height * scale + 36);
      ctx.font = "16px sans-serif";
      ctx.fillStyle = "#475569";
      ctx.fillText(spec, 24, vb.height * scale + 64, canvas.width - 48);
      const a = document.createElement("a");
      a.download = `sosico-${sport}-court-colours.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
  };

  const surprise = () => {
    const pool = courtShades.filter((s) => !s.name.startsWith("Line"));
    const pick = () => pool[Math.floor(Math.random() * pool.length)].hex;
    setColors({ surround: pick(), court: pick(), accent: pick(), lines: "#f8fafc" });
  };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,19,43,0.35)]">
      <div className="flex flex-wrap gap-2 border-b border-line bg-offwhite p-4 sm:px-6">
        {sportKeys.map((k) => (
          <button
            key={k}
            onClick={() => pickSport(k)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${sport === k ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-line hover:ring-court"}`}
          >
            {courts[k].label}
          </button>
        ))}
      </div>

      <div className={`grid gap-0 ${compact ? "lg:grid-cols-[1.5fr_1fr]" : "lg:grid-cols-[1.7fr_1fr]"}`}>
        <div className="relative flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#eef2f7,#dfe5ee)] p-5 sm:p-10">
          <div className="w-full [transform:perspective(1600px)_rotateX(14deg)] drop-shadow-[0_30px_30px_rgba(11,19,43,0.35)]">
            <CourtSvg sport={sport} c={colors} svgRef={svgRef} />
          </div>
          <p className="absolute bottom-3 left-5 font-mono text-[10px] text-slate-500">
            {def.court[0]} × {def.court[1]} m court · {def.plot[0]} × {def.plot[1]} m plot · to scale
          </p>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-7">
          <div>
            <p className="eyebrow text-court">1 · Choose a zone</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {zones.map((z) => (
                <button
                  key={z.key}
                  onClick={() => setZone(z.key)}
                  className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left text-sm transition ${zone === z.key ? "border-navy bg-navy text-white" : "border-line hover:border-court"}`}
                >
                  <span className="h-6 w-6 shrink-0 rounded-md ring-1 ring-black/10" style={{ background: colors[z.key] }} />
                  <span className="leading-tight">
                    <span className="block font-semibold">{z.label}</span>
                    <span className={`block font-mono text-[10px] ${zone === z.key ? "text-white/70" : "text-slate-400"}`}>{shadeName(colors[z.key])?.code ?? "custom"}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-court">2 · Pick a SOSICO shade</p>
            <div className="mt-3 grid grid-cols-8 gap-2">
              {courtShades.map((s) => {
                const on = colors[zone] === s.hex;
                return (
                  <button
                    key={s.code}
                    title={`${s.name} · ${s.code}`}
                    aria-label={`${s.name} ${s.code}`}
                    onClick={() => setColors((c) => ({ ...c, [zone]: s.hex }))}
                    className={`relative grid aspect-square place-items-center rounded-lg ring-1 ring-black/10 transition hover:scale-110 ${on ? "ring-2 ring-navy ring-offset-2" : ""}`}
                    style={{ background: s.hex }}
                  >
                    {on && <Check size={14} className={s.hex === "#f8fafc" || s.hex === "#f5c518" || s.hex === "#c9b48a" ? "text-navy" : "text-white"} />}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-slate-500">{shadeName(colors[zone])?.name ?? "Custom"} — plus 800+ RAL & custom shades on request.</p>
          </div>

          <div>
            <p className="eyebrow text-court">Or start from a preset</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {def.presets.map((p) => (
                <button key={p.name} onClick={() => setColors(p.colors)} className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3 text-xs font-medium transition hover:border-court">
                  <span className="flex overflow-hidden rounded-full">
                    <span className="h-5 w-3" style={{ background: p.colors.court }} />
                    <span className="h-5 w-3" style={{ background: p.colors.accent }} />
                    <span className="h-5 w-3" style={{ background: p.colors.surround }} />
                  </span>
                  {p.name}
                </button>
              ))}
              <button onClick={surprise} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium transition hover:border-court">
                <Shuffle size={13} /> Surprise me
              </button>
              <button onClick={() => setColors(def.defaults)} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium transition hover:border-court">
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
            <Link href={inquiryHref} className="flex items-center gap-2 rounded-full bg-terra px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-terra-dark">
              <Send size={16} /> Quote this design
            </Link>
            <button onClick={download} className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-court">
              <Download size={16} /> Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
