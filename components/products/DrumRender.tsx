import type { Product } from "@/lib/products";

/**
 * Studio-style vector renders of SOSICO packaging, each carrying the real SOSICO
 * logo (public/sosico-logo.png) on a branded label:
 *  - Division A acrylics → 20 L HDPE pail
 *  - Division B 1K PU → 200 L steel drum
 *  - Division B 2K PU → Part A pail + Part B can kit
 *  - Division C granules → 25 kg woven bag
 *  - Shock pad → wrapped roll
 */

export type PackKind = "pail" | "drum" | "kit" | "bag" | "roll";

export function packKind(p: Product): PackKind {
  if (p.packType === "bag") return "bag";
  if (p.packType === "roll") return "roll";
  if (p.division === "B") return /A\s*:\s*B/.test(p.mixRatio) ? "kit" : "drum";
  return "pail";
}

const NAVY = "#1b2d5c";
const GREEN = "#6fa544";
const divisionColor = (p: Product) => (p.division === "A" ? "#1d5fb8" : p.division === "B" ? GREEN : NAVY);
const LOGO_RATIO = 235 / 793;
const short = (name: string) => name.replace("™", "").replace("SOSICO-", "");

/** Brand swoosh echoing the logo's flowing lines. */
function Swoosh({ x, y, w, color, opacity = 1 }: { x: number; y: number; w: number; color: string; opacity?: number }) {
  return (
    <g fill="none" stroke={color} strokeLinecap="round" opacity={opacity}>
      {[0, 3, 6].map((o, i) => (
        <path key={o} d={`M${x} ${y + o} C ${x + w * 0.35} ${y - 6 + o}, ${x + w * 0.6} ${y + 8 + o}, ${x + w} ${y + o - 2}`} strokeWidth={i === 0 ? 1.6 : 0.9} />
      ))}
    </g>
  );
}

/** The printed label shared by every pack. */
function Label({ p, x, y, w, h, net, part }: { p: Product; x: number; y: number; w: number; h: number; net: string; part?: string }) {
  const logoW = w * 0.72;
  const nm = short(p.name);
  const fs = nm.length > 14 ? w * 0.085 : w * 0.105;
  const band = divisionColor(p);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill="#ffffff" />
      <image href="/sosico-logo.png" x={x + (w - logoW) / 2} y={y + h * 0.06} width={logoW} height={logoW * LOGO_RATIO} preserveAspectRatio="xMidYMid meet" />
      <rect x={x} y={y + h * 0.36} width={w} height={h * 0.3} fill={band} />
      <Swoosh x={x + 2} y={y + h * 0.4} w={w - 4} color="#ffffff" opacity={0.35} />
      <text x={x + w / 2} y={y + h * 0.36 + h * 0.15} textAnchor="middle" fill="#fff" fontSize={fs} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">
        {nm}
      </text>
      <text x={x + w / 2} y={y + h * 0.36 + h * 0.25} textAnchor="middle" fill="#fff" fillOpacity={0.85} fontSize={w * 0.05} fontFamily="var(--font-jetbrains), monospace">
        {p.sku}
        {part ? ` · ${part}` : ""}
      </text>
      <text x={x + w / 2} y={y + h * 0.78} textAnchor="middle" fill={NAVY} fontSize={w * 0.075} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">
        {net}
      </text>
      <text x={x + w / 2} y={y + h * 0.9} textAnchor="middle" fill="#64748b" fontSize={w * 0.042} fontFamily="var(--font-jetbrains), monospace" letterSpacing={0.4}>
        MADE IN INDIA · REENGUS, RAJASTHAN
      </text>
      <rect x={x} y={y + h - 2.5} width={w} height={2.5} fill={GREEN} />
    </g>
  );
}

function Shadow({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.11} fill="#000" opacity={0.22} />;
}

function Pail({ p, id, x = 30, y = 70, w = 140, net = "NET 20 L", part, tint = "#f4f6f9" }: { p: Product; id: string; x?: number; y?: number; w?: number; net?: string; part?: string; tint?: string }) {
  const h = w * 1.05;
  const taper = w * 0.06;
  return (
    <g>
      <defs>
        <linearGradient id={`pail-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#c9d1dc" />
          <stop offset="0.18" stopColor={tint} />
          <stop offset="0.55" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b8c2cf" />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2} cy={y + h + 4} rx={w * 0.5} />
      {/* handle */}
      <path d={`M${x + 6} ${y + 10} Q ${x + w / 2} ${y - w * 0.42} ${x + w - 6} ${y + 10}`} stroke="#8a95a5" strokeWidth={2.4} fill="none" />
      <rect x={x + w / 2 - 14} y={y - w * 0.2 - 3} width={28} height={7} rx={3.5} fill={NAVY} />
      {/* body */}
      <path d={`M${x} ${y + 8} L${x + taper} ${y + h} Q${x + w / 2} ${y + h + 8} ${x + w - taper} ${y + h} L${x + w} ${y + 8} Z`} fill={`url(#pail-${id})`} />
      {/* lid & rims */}
      <ellipse cx={x + w / 2} cy={y + 8} rx={w / 2 + 2} ry={9} fill="#e6eaf0" stroke="#aab4c2" />
      <ellipse cx={x + w / 2} cy={y + 6} rx={w / 2 - 6} ry={6} fill="#f8fafc" />
      {[22, 30].map((o) => (
        <path key={o} d={`M${x + 1} ${y + o} Q${x + w / 2} ${y + o + 8} ${x + w - 1} ${y + o}`} stroke="#000" strokeOpacity={0.08} strokeWidth={2.5} fill="none" />
      ))}
      <Label p={p} x={x + taper + 6} y={y + 40} w={w - 2 * taper - 12} h={h - 52} net={net} part={part} />
      {/* gloss */}
      <rect x={x + w * 0.16} y={y + 36} width={5} height={h - 50} rx={2.5} fill="#fff" opacity={0.5} />
    </g>
  );
}

function SteelDrum({ p, id }: { p: Product; id: string }) {
  const x = 30, y = 26, w = 140, h = 190;
  return (
    <g>
      <defs>
        <linearGradient id={`steel-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#0e1834" />
          <stop offset="0.3" stopColor="#2a3f78" />
          <stop offset="0.55" stopColor={NAVY} />
          <stop offset="1" stopColor="#0b132b" />
        </linearGradient>
      </defs>
      <Shadow cx={x + w / 2} cy={y + h + 2} rx={w * 0.52} />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={`url(#steel-${id})`} />
      <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={11} fill="#3a4f88" stroke="#1b2d5c" />
      <ellipse cx={x + w / 2} cy={y} rx={w / 2 - 6} ry={8} fill="#2b3f74" />
      <circle cx={x + w * 0.74} cy={y - 1} r={5} fill={GREEN} stroke="#0b132b" />
      <circle cx={x + w * 0.3} cy={y + 1} r={3.2} fill="#9aa6bd" />
      {[y + h * 0.33, y + h * 0.66].map((ry) => (
        <path key={ry} d={`M${x} ${ry} Q${x + w / 2} ${ry + 9} ${x + w} ${ry}`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} fill="none" />
      ))}
      {[y + h * 0.33, y + h * 0.66].map((ry) => (
        <path key={`h${ry}`} d={`M${x} ${ry - 3} Q${x + w / 2} ${ry + 6} ${x + w} ${ry - 3}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={1.5} fill="none" />
      ))}
      <Label p={p} x={x + 14} y={y + 44} w={w - 28} h={h * 0.52} net={/kg/.test(p.packaging) ? "NET 200 kg" : "NET 200 L"} />
      <rect x={x + w * 0.12} y={y + 8} width={5} height={h - 16} rx={2.5} fill="#fff" opacity={0.12} />
    </g>
  );
}

function Kit({ p, id }: { p: Product; id: string }) {
  const m = p.packaging.match(/(\d+(?:\.\d+)?)\s*kg A\s*\+\s*(\d+(?:\.\d+)?)\s*kg B/);
  const a = m ? `${m[1]} kg` : "Part A";
  const b = m ? `${m[2]} kg` : "Part B";
  return (
    <g>
      <Pail p={p} id={`${id}-a`} x={16} y={52} w={122} net={`PART A · ${a}`} part="RESIN" />
      {/* Part B metal can */}
      <defs>
        <linearGradient id={`can-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a96a8" />
          <stop offset="0.4" stopColor="#eef1f5" />
          <stop offset="1" stopColor="#7d899b" />
        </linearGradient>
      </defs>
      <Shadow cx={160} cy={214} rx={30} />
      <rect x={132} y={128} width={56} height={84} rx={4} fill={`url(#can-${id})`} />
      <ellipse cx={160} cy={128} rx={28} ry={5} fill="#c7cfda" stroke="#7d899b" />
      <rect x={136} y={146} width={48} height={52} rx={2} fill="#fff" />
      <image href="/sosico-logo.png" x={140} y={149} width={40} height={40 * LOGO_RATIO} />
      <rect x={136} y={164} width={48} height={14} fill={NAVY} />
      <text x={160} y={174} textAnchor="middle" fill="#fff" fontSize={6.5} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">PART B</text>
      <text x={160} y={190} textAnchor="middle" fill={NAVY} fontSize={7} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">{b}</text>
      <rect x={136} y={196} width={48} height={2} fill={GREEN} />
    </g>
  );
}

function Bag({ p, id }: { p: Product; id: string }) {
  const epdm = p.slug.includes("epdm");
  return (
    <g>
      <defs>
        <linearGradient id={`bag-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#dfe3e9" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cdd3db" />
        </linearGradient>
        <pattern id={`weave-${id}`} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 2h4M2 0v4" stroke="#000" strokeOpacity={0.06} />
        </pattern>
      </defs>
      <Shadow cx={100} cy={222} rx={74} />
      <path d="M38 34 Q100 22 162 34 L172 204 Q100 222 28 204 Z" fill={`url(#bag-${id})`} />
      <path d="M38 34 Q100 22 162 34 L172 204 Q100 222 28 204 Z" fill={`url(#weave-${id})`} />
      {/* stitched top */}
      <path d="M38 34 Q100 22 162 34" stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="3 2" fill="none" />
      <path d="M40 42 Q100 30 160 42" stroke="#000" strokeOpacity={0.06} strokeWidth={3} fill="none" />
      <Label p={p} x={48} y={58} w={104} h={128} net="NET 25 kg" />
      {/* granule window */}
      <g>
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={i} cx={64 + (i % 9) * 9} cy={194 + Math.floor(i / 9) * 6} r={2.2} fill={epdm ? ["#c4472f", "#2f7a45", "#1d5fb8"][i % 3] : "#1f2125"} />
        ))}
      </g>
    </g>
  );
}

function Roll({ p, id }: { p: Product; id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`roll-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3d44" />
          <stop offset="0.45" stopColor="#24262b" />
          <stop offset="1" stopColor="#141518" />
        </linearGradient>
      </defs>
      <Shadow cx={110} cy={196} rx={86} />
      <rect x={48} y={60} width={150} height={128} rx={6} fill={`url(#roll-${id})`} />
      <ellipse cx={48} cy={124} rx={26} ry={64} fill="#1b1c20" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <ellipse key={i} cx={48} cy={124} rx={24 - i * 2.7} ry={62 - i * 7} fill="none" stroke="#3b3e45" strokeWidth={1.3} />
      ))}
      <ellipse cx={48} cy={124} rx={4} ry={10} fill="#0b0c0e" />
      {/* branded sleeve */}
      <rect x={96} y={60} width={64} height={128} fill="#fff" opacity={0.96} />
      <image href="/sosico-logo.png" x={100} y={68} width={56} height={56 * LOGO_RATIO} />
      <rect x={96} y={96} width={64} height={40} fill={NAVY} />
      <Swoosh x={98} y={102} w={60} color="#ffffff" opacity={0.3} />
      <text x={128} y={114} textAnchor="middle" fill="#fff" fontSize={8.5} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">{short(p.name)}</text>
      <text x={128} y={126} textAnchor="middle" fill="#fff" fillOpacity={0.85} fontSize={6} fontFamily="var(--font-jetbrains), monospace">{p.sku}</text>
      <text x={128} y={152} textAnchor="middle" fill={NAVY} fontSize={7.5} fontWeight={800} fontFamily="var(--font-jakarta), sans-serif">4 – 10 mm × 1.25 m</text>
      <text x={128} y={168} textAnchor="middle" fill="#64748b" fontSize={4.6} fontFamily="var(--font-jetbrains), monospace">MADE IN INDIA</text>
      <rect x={96} y={184} width={64} height={2.5} fill={GREEN} />
    </g>
  );
}

export default function DrumRender({ product, className = "" }: { product: Product; className?: string }) {
  const kind = packKind(product);
  const id = product.slug;
  const label = { pail: "20 L pail", drum: "200 L steel drum", kit: "two-component kit", bag: "25 kg bag", roll: "roll" }[kind];
  return (
    <svg viewBox="0 0 200 230" className={className} role="img" aria-label={`${product.name} — SOSICO ${label}`}>
      {kind === "pail" && <Pail p={product} id={id} />}
      {kind === "drum" && <SteelDrum p={product} id={id} />}
      {kind === "kit" && <Kit p={product} id={id} />}
      {kind === "bag" && <Bag p={product} id={id} />}
      {kind === "roll" && <Roll p={product} id={id} />}
    </svg>
  );
}
