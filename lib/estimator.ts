import { getProduct } from "./products";

export type MaterialLine = {
  slug: string;
  label: string;
  /** kg per m² (concentrate / as supplied) */
  kgPerM2: number;
  /** For rolls: m² per m² of court */
  m2PerM2?: number;
};

export type EstimatorSystem = {
  id: string;
  label: string;
  note: string;
  lines: MaterialLine[];
  /** running metres of line marking for a typical court of this type, per 100 m² */
  lineMetresPer100m2: number;
  lineSlug: string;
};

export const estimatorSystems: EstimatorSystem[] = [
  {
    id: "acrylic-8",
    label: "8-Layer Cushioned Tennis",
    note: "Primer · Resurfacer · 3× Coarse · 2× Fine · Colour (2 passes)",
    lines: [
      { slug: "sosico-prime", label: "Primer (1 coat)", kgPerM2: 0.12 },
      { slug: "sosico-resurfacer", label: "Resurfacer (1 coat)", kgPerM2: 0.3 },
      { slug: "sosico-cushion-coarse", label: "Cushion Coarse (3 coats)", kgPerM2: 2.25 },
      { slug: "sosico-cushion-fine", label: "Cushion Fine (2 coats)", kgPerM2: 0.9 },
      { slug: "sosico-color-pro", label: "Color Pro (2 passes)", kgPerM2: 0.5 },
    ],
    lineMetresPer100m2: 50,
    lineSlug: "sosico-line",
  },
  {
    id: "acrylic-5",
    label: "5-Layer Pro (Pickleball / Basketball)",
    note: "Primer · 2× Resurfacer · 2× Colour",
    lines: [
      { slug: "sosico-prime", label: "Primer (1 coat)", kgPerM2: 0.12 },
      { slug: "sosico-resurfacer", label: "Resurfacer (2 coats)", kgPerM2: 0.6 },
      { slug: "sosico-color-pro", label: "Color Pro (2 coats)", kgPerM2: 0.5 },
    ],
    lineMetresPer100m2: 55,
    lineSlug: "sosico-line",
  },
  {
    id: "track-13",
    label: "13 mm Sandwich Track",
    note: "PU primer · 10 mm SBR mat · pore seal · 2.5 mm Full-PUR + EPDM",
    lines: [
      { slug: "sosico-pu-prime", label: "PU Primer", kgPerM2: 0.2 },
      { slug: "sosico-sbr", label: "SBR 1–4 mm granules", kgPerM2: 7.0 },
      { slug: "sosico-bind-1k", label: "Bind 1K aromatic binder", kgPerM2: 1.4 },
      { slug: "sosico-spray-2k", label: "Spray 2K pore sealer", kgPerM2: 1.0 },
      { slug: "sosico-cast-full-pur", label: "Cast Full-PUR wear layer", kgPerM2: 3.4 },
      { slug: "sosico-epdm-virgin", label: "EPDM Virgin 1–3.5 mm broadcast", kgPerM2: 1.8 },
    ],
    lineMetresPer100m2: 0,
    lineSlug: "sosico-pu-line",
  },
  {
    id: "indoor-7-2",
    label: "7+2 mm Indoor PU (FIBA / BWF)",
    note: "PU primer · 7 mm shock pad · pore seal · 2 mm Level 2K · Matte Coat",
    lines: [
      { slug: "sosico-pu-prime", label: "PU Primer", kgPerM2: 0.15 },
      { slug: "sosico-shockpad", label: "ShockPad 7 mm roll", kgPerM2: 0, m2PerM2: 1.03 },
      { slug: "sosico-bind-1k", label: "Bind 1K pad adhesive", kgPerM2: 0.35 },
      { slug: "sosico-level-2k", label: "Level 2K (pore seal + 2 mm)", kgPerM2: 3.4 },
      { slug: "sosico-matte-coat-2k", label: "Matte Coat 2K", kgPerM2: 0.12 },
    ],
    lineMetresPer100m2: 35,
    lineSlug: "sosico-pu-line",
  },
];

export type EstimateRow = {
  label: string;
  product: string;
  kg: number;
  litres?: number;
  packs: string;
};

const DRUM_L = 200;
const PAIL_L = 20;
const BAG_KG = 25;
const PU_DRUM_KG = 200;
const PU_PAIL_KG = 20;
const ROLL_M2 = 1.25 * 15; // 7 mm roll: 1.25 m × 15 m

function acrylicPacks(litres: number) {
  const drums = Math.floor(litres / DRUM_L);
  const rem = litres - drums * DRUM_L;
  let pails = Math.ceil(rem / PAIL_L);
  if (pails * PAIL_L >= DRUM_L) return `${drums + 1} × 200 L drum`;
  const parts = [];
  if (drums) parts.push(`${drums} × 200 L drum`);
  if (pails) parts.push(`${pails} × 20 L pail`);
  if (!parts.length) pails = 0;
  return parts.join(" + ") || "—";
}

function puPacks(kg: number) {
  const drums = Math.floor(kg / PU_DRUM_KG);
  const rem = kg - drums * PU_DRUM_KG;
  const pails = Math.ceil(rem / PU_PAIL_KG);
  if (pails * PU_PAIL_KG >= PU_DRUM_KG) return `${drums + 1} × 200 kg drum`;
  const parts = [];
  if (drums) parts.push(`${drums} × 200 kg drum`);
  if (pails) parts.push(`${pails} × 20 kg kit`);
  return parts.join(" + ") || "—";
}

export function estimate(systemId: string, areaM2: number, wastePct: number): EstimateRow[] {
  const sys = estimatorSystems.find((s) => s.id === systemId);
  if (!sys || !(areaM2 > 0)) return [];
  const f = 1 + wastePct / 100;
  const rows: EstimateRow[] = sys.lines.map((l) => {
    const p = getProduct(l.slug)!;
    if (p.packType === "roll") {
      const m2 = areaM2 * (l.m2PerM2 ?? 1) * f;
      return {
        label: l.label,
        product: p.name,
        kg: 0,
        packs: `${Math.ceil(m2 / ROLL_M2)} rolls (${m2.toFixed(0)} m²)`,
      };
    }
    const kg = areaM2 * l.kgPerM2 * f;
    if (p.packType === "bag") {
      return { label: l.label, product: p.name, kg, packs: `${Math.ceil(kg / BAG_KG)} × 25 kg bag` };
    }
    if (p.division === "A") {
      const litres = kg / (p.density ?? 1.3);
      return { label: l.label, product: p.name, kg, litres, packs: acrylicPacks(litres) };
    }
    return { label: l.label, product: p.name, kg, packs: puPacks(kg) };
  });
  if (sys.lineMetresPer100m2 > 0) {
    const metres = (areaM2 / 100) * sys.lineMetresPer100m2;
    const lp = getProduct(sys.lineSlug)!;
    if (lp.division === "A") {
      const litres = (metres / 90) * 2 * f; // 2 coats
      rows.push({
        label: `Line marking (≈ ${metres.toFixed(0)} running m, 2 coats)`,
        product: lp.name,
        kg: litres * (lp.density ?? 1.4),
        litres,
        packs: `${Math.ceil(litres / 5)} × 5 L can`,
      });
    } else {
      const kg = (metres / 13) * f;
      rows.push({
        label: `Line marking (≈ ${metres.toFixed(0)} running m)`,
        product: lp.name,
        kg,
        packs: `${Math.ceil(kg / 5)} × 5 kg kit`,
      });
    }
  }
  return rows;
}

export const courtPresets = [
  { label: "Tennis — 36.6 × 18.3 m (full plot)", area: 670 },
  { label: "Pickleball — 18.3 × 9.1 m", area: 167 },
  { label: "Basketball — 32 × 19 m (with run-off)", area: 608 },
  { label: "Badminton (4 courts) — 34 × 18 m", area: 612 },
  { label: "400 m standard track — 8 lanes", area: 7600 },
];
