"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import type { SwatchKind } from "@/lib/products";
import { hashString, mulberry32, shade } from "@/lib/rng";

type Props = { kind: SwatchKind; color: string; seed: string; active?: boolean; className?: string };

const EPDM_COLORS = ["#c4472f", "#1f6b4a", "#2b6cb0", "#e0b43a", "#6b7280", "#7c3aed"];

export default function MaterialSwatch({ kind, color, seed, active = false, className = "" }: Props) {
  const rand = useMemo(() => mulberry32(hashString(seed)), [seed]);

  const granules = useMemo(() => {
    const r = mulberry32(hashString(seed + kind));
    const count = kind === "cushion-fine" ? 220 : kind === "cushion-coarse" ? 120 : kind === "sbr" || kind === "epdm" ? 70 : kind === "shockpad" ? 160 : kind === "color" || kind === "filler" ? 160 : 0;
    const sizeMin = kind === "cushion-fine" ? 0.8 : kind === "color" || kind === "filler" ? 0.5 : kind === "cushion-coarse" ? 1.4 : kind === "shockpad" ? 1.6 : 3;
    const sizeMax = kind === "cushion-fine" ? 1.8 : kind === "color" || kind === "filler" ? 1.3 : kind === "cushion-coarse" ? 3 : kind === "shockpad" ? 3.5 : 7;
    return Array.from({ length: count }, () => {
      const s = sizeMin + r() * (sizeMax - sizeMin);
      const pts = Array.from({ length: 6 }, (_, k) => {
        const a = (k / 6) * Math.PI * 2;
        const rr = s * (0.65 + r() * 0.5);
        return [Math.cos(a) * rr, Math.sin(a) * rr];
      });
      return {
        x: r() * 200,
        y: r() * 200,
        d: "M" + pts.map((p) => p.map((v) => v.toFixed(2)).join(",")).join("L") + "Z",
        rot: r() * 360,
        fill:
          kind === "epdm"
            ? r() < 0.82
              ? shade(color, Math.round((r() - 0.5) * 30))
              : EPDM_COLORS[Math.floor(r() * EPDM_COLORS.length)]
            : kind === "color" || kind === "filler"
              ? shade(color, Math.round(40 + r() * 50))
              : shade(color, Math.round((r() - 0.3) * 40)),
      };
    });
  }, [seed, kind, color]);

  const isLiquid = ["primer", "pu-clear", "pu-amber", "pu-level", "pu-cast", "pu-spray", "gloss", "paste"].includes(kind);
  const ripples = useMemo(() => Array.from({ length: 3 }, () => ({ x: 40 + rand() * 120, y: 40 + rand() * 120 })), [rand]);

  return (
    <div className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`} style={{ background: color }}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`sheen-${seed}`} cx="30%" cy="25%" r="80%">
            <stop offset="0" stopColor="#fff" stopOpacity={kind === "pu-matte" ? 0.05 : kind === "gloss" || kind.startsWith("pu") ? 0.35 : 0.12} />
            <stop offset="1" stopColor="#000" stopOpacity="0.25" />
          </radialGradient>
          <linearGradient id={`flow-${seed}`} x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id={`noise-${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency={kind === "pu-matte" ? 1.6 : 0.9} numOctaves="2" seed={hashString(seed) % 100} />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" />
          </filter>
        </defs>

        {/* base micro-texture */}
        <rect width="200" height="200" filter={`url(#noise-${seed})`} opacity={isLiquid ? 0.35 : 0.9} />

        {/* granules */}
        <motion.g animate={active ? { scale: [1, 0.97, 1] } : { scale: 1 }} transition={{ duration: 0.6, repeat: active ? Infinity : 0, repeatDelay: 0.4 }} style={{ transformOrigin: "100px 100px" }}>
          {granules.map((g, i) => (
            <path key={i} d={g.d} transform={`translate(${g.x} ${g.y}) rotate(${g.rot})`} fill={g.fill} />
          ))}
        </motion.g>

        {/* liquid flow sheen */}
        {isLiquid && (
          <>
            <motion.rect
              y="0"
              width="120"
              height="200"
              fill={`url(#flow-${seed})`}
              initial={{ x: -140 }}
              animate={{ x: [-140, 240] }}
              transition={{ duration: active ? 1.6 : 3.6, repeat: Infinity, ease: "easeInOut" }}
              transform="skewX(-15)"
            />
            {ripples.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x}
                cy={p.y}
                fill="none"
                stroke="#fff"
                strokeOpacity="0.35"
                initial={{ r: 0, opacity: 0.6 }}
                animate={{ r: [0, 46], opacity: [0.6, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.9 }}
              />
            ))}
          </>
        )}

        {/* line paint stripe */}
        {kind === "line" && (
          <>
            <rect width="200" height="200" fill="#1c4f9c" />
            <rect width="200" height="200" filter={`url(#noise-${seed})`} />
            <motion.rect x="78" width="44" fill="#f8fafc" initial={{ height: 0 }} animate={{ height: 200 }} transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }} />
          </>
        )}

        {/* shock pad perforation lines */}
        {kind === "shockpad" &&
          Array.from({ length: 6 }, (_, i) => <line key={i} x1="0" x2="200" y1={20 + i * 34} y2={20 + i * 34} stroke="#000" strokeOpacity="0.25" strokeWidth="0.6" />)}

        <rect width="200" height="200" fill={`url(#sheen-${seed})`} />
      </svg>
    </div>
  );
}
