export type VizKind =
  | "substrate"
  | "primer"
  | "filler"
  | "cushion-coarse"
  | "cushion-fine"
  | "color"
  | "line"
  | "sbr-base"
  | "pore-seal"
  | "cast-epdm"
  | "shockpad"
  | "self-level"
  | "matte";

export type Layer = {
  id: string;
  name: string;
  /** Product SKU display name, e.g. "SOSICO-Prime™" */
  sku?: string;
  /** Slug of the product in lib/products.ts */
  productSlug?: string;
  /** Dry film / installed thickness label */
  thickness: string;
  /** Visual height weight for the stack renderer */
  weight: number;
  consumption: string;
  standard: string;
  color: string;
  /** Whether the court colour visualizer recolours this layer */
  tintable?: boolean;
  viz: VizKind;
  role: string;
  detail: string;
};

export type PerformanceRow = { label: string; value: string; method: string };

export type CourtSystem = {
  id: string;
  name: string;
  short: string;
  sports: string;
  totalThickness: string;
  headlineStandard: string;
  description: string;
  defaultTopColor: string;
  performance: PerformanceRow[];
  /** Ordered bottom (sub-base) → top */
  layers: Layer[];
};

const concrete: Layer = {
  id: "subbase",
  name: "M25 Concrete / DBM Asphalt Sub-Base",
  thickness: "100 – 150 mm",
  weight: 2.2,
  consumption: "Slope 1:100 (≤ 1 %)",
  standard: "IS 456 · ASTM F2157 planarity ±6 mm / 3 m",
  color: "#8b8f98",
  viz: "substrate",
  role: "Load-bearing, planar, fully cured base",
  detail:
    "28-day cured M25 concrete with light broom finish, or 40 mm DBM asphalt over WMM. Planarity verified with a 3 m straight-edge; no ponding deeper than a 1 mm coin after 1 hour drainage.",
};

export const systems: CourtSystem[] = [
  {
    id: "acrylic-8",
    name: "8-Layer Cushioned Acrylic Court",
    short: "8-Layer Cushioned",
    sports: "Tennis · Pickleball",
    totalThickness: "≈ 2.7 – 3.0 mm",
    headlineStandard: "ITF Court Pace Rating 1 – 5",
    description:
      "Tournament-grade cushioned acrylic build-up: three coarse and two fine rubber-filled cushion coats beneath a UV-stabilised textured colour coat. Reduces joint loading while keeping true, predictable ball bounce.",
    defaultTopColor: "#1c4f9c",
    performance: [
      { label: "Court Pace Rating", value: "CPR 30 – 44 (ITF Cat. 2 – 4)", method: "ITF CS 01/02" },
      { label: "Force Reduction", value: "≥ 15 %", method: "EN 14808" },
      { label: "Ball Rebound", value: "≥ 85 %", method: "EN 12235" },
      { label: "Skid Resistance (wet)", value: "55 – 80 BPN", method: "EN 13036-4" },
    ],
    layers: [
      concrete,
      {
        id: "a8-1",
        name: "Layer 1 — Primer / Moisture Seal",
        sku: "SOSICO-Prime™",
        productSlug: "sosico-prime",
        thickness: "0.05 mm DFT",
        weight: 0.5,
        consumption: "0.10 – 0.15 kg/m²",
        standard: "ASTM D4541 pull-off ≥ 1.5 MPa",
        color: "#c9b98a",
        viz: "primer",
        role: "Penetrates capillaries, binds laitance, blocks rising vapour",
        detail:
          "Waterborne epoxy-acrylic primer diluted 1:1 with clean water. Wets out the capillary network of the concrete, consolidates surface laitance and forms the anchor profile for every coat above.",
      },
      {
        id: "a8-2",
        name: "Layer 2 — Acrylic Resurfacer",
        sku: "SOSICO-Resurfacer™",
        productSlug: "sosico-resurfacer",
        thickness: "0.30 mm",
        weight: 0.8,
        consumption: "0.30 kg/m² (concentrate)",
        standard: "ASTM D2697 volume solids",
        color: "#5f6672",
        viz: "filler",
        role: "Fills surface voids and creates a uniform, closed texture",
        detail:
          "High-solids acrylic filler mixed on site with 60–80 mesh silica sand and water, squeegee-applied to close the open pores of broom-finished concrete or asphalt.",
      },
      {
        id: "a8-3",
        name: "Layer 3 — Coarse Cushion Coat #1",
        sku: "SOSICO-Cushion Coarse™",
        productSlug: "sosico-cushion-coarse",
        thickness: "0.50 mm",
        weight: 1.05,
        consumption: "0.75 kg/m²",
        standard: "EN 14808 force reduction",
        color: "#2b2d31",
        viz: "cushion-coarse",
        role: "Primary energy-absorbing elastomeric mass",
        detail:
          "Acrylic latex loaded with 0.5–1.0 mm SBR/EPDM granules. Each pass is squeegeed perpendicular to the previous one to build an even cushion bed.",
      },
      {
        id: "a8-4",
        name: "Layer 4 — Coarse Cushion Coat #2",
        sku: "SOSICO-Cushion Coarse™",
        productSlug: "sosico-cushion-coarse",
        thickness: "0.50 mm",
        weight: 1.05,
        consumption: "0.75 kg/m²",
        standard: "EN 14808 force reduction",
        color: "#303237",
        viz: "cushion-coarse",
        role: "Builds cushion depth, applied at 90° to coat #1",
        detail:
          "Cross-hatched application eliminates squeegee ridges. Allow minimum 4 hours at 25 °C before the next pass.",
      },
      {
        id: "a8-5",
        name: "Layer 5 — Coarse Cushion Coat #3",
        sku: "SOSICO-Cushion Coarse™",
        productSlug: "sosico-cushion-coarse",
        thickness: "0.50 mm",
        weight: 1.05,
        consumption: "0.75 kg/m²",
        standard: "EN 14808 force reduction",
        color: "#35383d",
        viz: "cushion-coarse",
        role: "Completes the coarse cushion bed (1.5 mm total)",
        detail:
          "Final coarse pass. Lightly scrape any granule ridges before moving to the fine cushion coats.",
      },
      {
        id: "a8-6",
        name: "Layer 6 — Fine Cushion Coat #1",
        sku: "SOSICO-Cushion Fine™",
        productSlug: "sosico-cushion-fine",
        thickness: "0.30 mm",
        weight: 0.75,
        consumption: "0.45 kg/m²",
        standard: "EN 12235 ball rebound",
        color: "#46494f",
        viz: "cushion-fine",
        role: "Closes the coarse texture, refines planarity",
        detail:
          "0.2–0.5 mm micro-rubber cushion coat that seals the coarse bed and restores a tight, uniform surface for the colour system.",
      },
      {
        id: "a8-7",
        name: "Layer 7 — Fine Cushion Coat #2",
        sku: "SOSICO-Cushion Fine™",
        productSlug: "sosico-cushion-fine",
        thickness: "0.30 mm",
        weight: 0.75,
        consumption: "0.45 kg/m²",
        standard: "EN 12235 ball rebound",
        color: "#50545b",
        viz: "cushion-fine",
        role: "Final cushion pass, ready for colour",
        detail: "Applied at 90° to fine coat #1. Total cushion package ≈ 2.1 mm dry.",
      },
      {
        id: "a8-8",
        name: "Layer 8 — Textured Colour Coat",
        sku: "SOSICO-Color Pro™",
        productSlug: "sosico-color-pro",
        thickness: "0.25 mm",
        weight: 0.7,
        consumption: "0.25 kg/m² (2 passes)",
        standard: "ITF CS 01/02 · ASTM G154 QUV",
        color: "#1c4f9c",
        tintable: true,
        viz: "color",
        role: "Playing surface: pace, grip, UV and colour",
        detail:
          "UV-stabilised 100 % acrylic colour with rutile TiO₂ and calibrated silica grit. Sand loading tunes the court from ITF Category 1 (slow) to Category 5 (fast).",
      },
      {
        id: "a8-line",
        name: "Line Marking",
        sku: "SOSICO-Line™",
        productSlug: "sosico-line",
        thickness: "0.10 mm · 50 mm wide",
        weight: 0.35,
        consumption: "≈ 1 L / 90 running m",
        standard: "ITF Rules of Tennis — Appendix",
        color: "#f8fafc",
        viz: "line",
        role: "Crisp, non-slip, high-opacity court lines",
        detail: "Masked with sealed tape edges for razor-sharp 50 mm lines that match the slip resistance of the colour coat.",
      },
    ],
  },
  {
    id: "acrylic-5",
    name: "5-Layer Pro Acrylic Court",
    short: "5-Layer Pro",
    sports: "Basketball · Pickleball · Multi-Sport",
    totalThickness: "≈ 1.0 – 1.2 mm",
    headlineStandard: "ASTM F2157 · EN 13036-4",
    description:
      "Hard-wearing non-cushioned acrylic for high-traffic outdoor basketball, pickleball and school multi-sport courts. Fast, consistent bounce and a 5-year+ colour life.",
    defaultTopColor: "#1f6b4a",
    performance: [
      { label: "Ball Rebound (basketball)", value: "≥ 93 %", method: "EN 12235" },
      { label: "Skid Resistance (wet)", value: "60 – 90 BPN", method: "EN 13036-4" },
      { label: "Taber Abrasion", value: "< 0.25 g / 1000 cyc", method: "ASTM D4060 CS-17" },
      { label: "Colour Change", value: "ΔE < 3 after 1000 h", method: "ASTM G154" },
    ],
    layers: [
      concrete,
      {
        id: "a5-1",
        name: "Layer 1 — Primer",
        sku: "SOSICO-Prime™",
        productSlug: "sosico-prime",
        thickness: "0.05 mm DFT",
        weight: 0.5,
        consumption: "0.10 – 0.15 kg/m²",
        standard: "ASTM D4541 pull-off ≥ 1.5 MPa",
        color: "#c9b98a",
        viz: "primer",
        role: "Bond coat and moisture seal",
        detail: "Diluted 1:1, roller or squeegee applied to SSD-dry concrete. Tack-free in 60 min at 30 °C.",
      },
      {
        id: "a5-2",
        name: "Layer 2 — Resurfacer Coat #1",
        sku: "SOSICO-Resurfacer™",
        productSlug: "sosico-resurfacer",
        thickness: "0.30 mm",
        weight: 0.85,
        consumption: "0.30 kg/m²",
        standard: "ASTM D2697 volume solids",
        color: "#5f6672",
        viz: "filler",
        role: "Fills pores and minor texture",
        detail: "Sand-filled acrylic filler, squeegee applied along the length of the court.",
      },
      {
        id: "a5-3",
        name: "Layer 3 — Resurfacer Coat #2",
        sku: "SOSICO-Resurfacer™",
        productSlug: "sosico-resurfacer",
        thickness: "0.30 mm",
        weight: 0.85,
        consumption: "0.30 kg/m²",
        standard: "ASTM D2697 volume solids",
        color: "#686f7b",
        viz: "filler",
        role: "Uniform, closed base for colour",
        detail: "Applied at 90° to coat #1 for a ridge-free, dense surface.",
      },
      {
        id: "a5-4",
        name: "Layer 4 — Colour Coat #1",
        sku: "SOSICO-Color Pro™",
        productSlug: "sosico-color-pro",
        thickness: "0.20 mm",
        weight: 0.65,
        consumption: "0.25 kg/m²",
        standard: "ASTM G154 QUV",
        color: "#1a5c40",
        tintable: true,
        viz: "color",
        role: "Base colour and texture",
        detail: "Textured acrylic colour with calibrated silica for traction.",
      },
      {
        id: "a5-5",
        name: "Layer 5 — Colour Coat #2",
        sku: "SOSICO-Color Pro™",
        productSlug: "sosico-color-pro",
        thickness: "0.20 mm",
        weight: 0.65,
        consumption: "0.25 kg/m²",
        standard: "ASTM G154 QUV · EN 13036-4",
        color: "#1f6b4a",
        tintable: true,
        viz: "color",
        role: "Finish colour, UV shield",
        detail: "Second colour pass for full hiding and uniform sheen.",
      },
      {
        id: "a5-line",
        name: "Line Marking",
        sku: "SOSICO-Line™",
        productSlug: "sosico-line",
        thickness: "0.10 mm · 50 mm wide",
        weight: 0.35,
        consumption: "≈ 1 L / 90 running m",
        standard: "FIBA Official Basketball Rules — Court",
        color: "#f8fafc",
        viz: "line",
        role: "Game lines",
        detail: "High-opacity acrylic line paint with anti-slip micro-silica.",
      },
    ],
  },
  {
    id: "track-13",
    name: "13 mm World Athletics Sandwich Track",
    short: "13 mm Sandwich Track",
    sports: "400 m Tracks · Runways",
    totalThickness: "13 mm nominal (≥ 10 mm at any point)",
    headlineStandard: "World Athletics Track & Runway Specification",
    description:
      "In-situ sandwich system: a machine-paved SBR/PU base mat, pore-sealed and finished with a self-levelling Full-PUR wear layer broadcast with virgin EPDM. The construction used for certified competition tracks.",
    defaultTopColor: "#c4472f",
    performance: [
      { label: "Force Reduction", value: "35 – 50 %", method: "World Athletics / EN 14808" },
      { label: "Vertical Deformation", value: "0.6 – 2.5 mm", method: "EN 14809" },
      { label: "Tensile Strength", value: "≥ 0.5 MPa", method: "EN 12230" },
      { label: "Elongation at Break", value: "≥ 40 %", method: "EN 12230" },
    ],
    layers: [
      { ...concrete, name: "Asphalt Sub-Base (DBM 40 mm + BC 25 mm)", standard: "Planarity ≤ 6 mm / 4 m", consumption: "Cross-fall ≤ 1 % · Running ≤ 0.1 %" },
      {
        id: "t-1",
        name: "PU Primer",
        sku: "SOSICO-PU Prime™",
        productSlug: "sosico-pu-prime",
        thickness: "Film-forming",
        weight: 0.4,
        consumption: "0.15 – 0.25 kg/m²",
        standard: "EN 12230 bond",
        color: "#8c7a4e",
        viz: "primer",
        role: "Bonds the base mat to asphalt",
        detail: "1K moisture-cure MDI primer sprayed or rolled on clean, dry asphalt.",
      },
      {
        id: "t-2",
        name: "SBR Base Mat — 10 mm",
        sku: "SOSICO-SBR™ + SOSICO-Bind 1K™",
        productSlug: "sosico-sbr",
        thickness: "10 mm",
        weight: 3.2,
        consumption: "7.0 kg SBR + 1.4 kg binder / m²",
        standard: "World Athletics FR / VD",
        color: "#1e1f22",
        viz: "sbr-base",
        role: "Shock-absorbing elastic foundation",
        detail:
          "1–4 mm SBR granules mixed with 18–20 % aromatic 1K PU binder and paved with a laser-controlled paver.",
      },
      {
        id: "t-3",
        name: "Pore Sealer",
        sku: "SOSICO-Spray 2K™",
        productSlug: "sosico-spray-2k",
        thickness: "0.5 mm",
        weight: 0.55,
        consumption: "1.0 kg/m²",
        standard: "Water-tightness check",
        color: "#3a3b3f",
        viz: "pore-seal",
        role: "Closes base-mat porosity before casting",
        detail: "Thixotropic 2K PU slurry trowelled into the base mat so the cast layer cannot drain away.",
      },
      {
        id: "t-4",
        name: "Full-PUR Wear Layer + EPDM Broadcast",
        sku: "SOSICO-Cast Full-PUR™ + SOSICO-EPDM Virgin™",
        productSlug: "sosico-cast-full-pur",
        thickness: "2.5 mm",
        weight: 1.3,
        consumption: "3.4 kg PU + 1.8 kg EPDM 1–3.5 mm / m²",
        standard: "EN 12230 · EN 13036-4 (≥ 0.5 wet)",
        color: "#c4472f",
        tintable: true,
        viz: "cast-epdm",
        role: "Spike-resistant, UV-stable running surface",
        detail:
          "100 % solids casting resin self-levels over the sealed mat; 1–3.5 mm virgin EPDM is broadcast to refusal while wet for grip and spike resistance.",
      },
      {
        id: "t-line",
        name: "Lane Line Marking",
        sku: "SOSICO-PU Line™",
        productSlug: "sosico-pu-line",
        thickness: "50 mm lanes",
        weight: 0.35,
        consumption: "≈ 12 – 15 running m / kg",
        standard: "World Athletics Track Facilities Manual",
        color: "#f8fafc",
        viz: "line",
        role: "Lanes, start/finish and hurdle marks",
        detail: "Flexible 2K PU enamel that elongates with the track and resists spike abrasion.",
      },
    ],
  },
  {
    id: "indoor-7-2",
    name: "7 + 2 mm Seamless Indoor PU System",
    short: "7+2 mm Indoor PU",
    sports: "FIBA Basketball · BWF Badminton · Volleyball",
    totalThickness: "≈ 9.3 mm",
    headlineStandard: "EN 14904 (FIBA / BWF indoor performance)",
    description:
      "Area-elastic indoor build: a 7 mm prefabricated rubber-PU shock pad, pore-sealed, topped with 2 mm of self-levelling PU and an aliphatic anti-glare wear coat. Seamless, hygienic and broadcast-friendly.",
    defaultTopColor: "#2b6cb0",
    performance: [
      { label: "Force Reduction", value: "≥ 25 % (typ. 30 – 35 %)", method: "EN 14808" },
      { label: "Vertical Deformation", value: "≤ 5 mm", method: "EN 14809" },
      { label: "Ball Rebound", value: "≥ 90 %", method: "EN 12235" },
      { label: "Specular Reflection", value: "≤ 30 % @ 85°", method: "EN 13745" },
    ],
    layers: [
      { ...concrete, name: "M25 Concrete Slab (with DPM)", consumption: "RH ≤ 75 % (ASTM F2170)", standard: "ASTM F2170 · F1869" },
      {
        id: "i-1",
        name: "PU Primer",
        sku: "SOSICO-PU Prime™",
        productSlug: "sosico-pu-prime",
        thickness: "Film-forming",
        weight: 0.4,
        consumption: "0.15 kg/m²",
        standard: "ASTM D4541",
        color: "#8c7a4e",
        viz: "primer",
        role: "Adhesion and dust consolidation",
        detail: "Rolled onto shot-blasted, dust-free concrete.",
      },
      {
        id: "i-2",
        name: "Shock Pad — 7 mm Prefab Roll",
        sku: "SOSICO-ShockPad™ + SOSICO-Bind 1K™",
        productSlug: "sosico-shockpad",
        thickness: "7 mm",
        weight: 2.6,
        consumption: "1.0 m² roll + 0.35 kg adhesive / m²",
        standard: "EN 14808 · EN 14809",
        color: "#26282c",
        viz: "shockpad",
        role: "Area-elastic energy absorption",
        detail: "Rubber-PU underlay bonded with 1K PU adhesive using a notched trowel; seams butt-jointed and taped.",
      },
      {
        id: "i-3",
        name: "Pore Seal Scratch Coat",
        sku: "SOSICO-Level 2K™",
        productSlug: "sosico-level-2k",
        thickness: "0.3 mm",
        weight: 0.45,
        consumption: "0.6 kg/m²",
        standard: "Pinhole-free inspection",
        color: "#4a4d54",
        viz: "pore-seal",
        role: "Seals the pad so the top coat stays pinhole-free",
        detail: "Thin, trowel-applied scratch coat of the 2K resin thickened with fumed silica.",
      },
      {
        id: "i-4",
        name: "Self-Levelling PU — 2 mm",
        sku: "SOSICO-Level 2K™",
        productSlug: "sosico-level-2k",
        thickness: "2.0 mm",
        weight: 1.15,
        consumption: "2.8 kg/m²",
        standard: "EN 14904 · Shore A 55 – 65",
        color: "#2b6cb0",
        tintable: true,
        viz: "self-level",
        role: "Seamless, point-elastic wear body",
        detail: "Part A polyol + Part B MDI (4 : 1 by weight) poured and spread with a pin-rake, then spike-rolled.",
      },
      {
        id: "i-5",
        name: "Anti-Glare Wear Coat",
        sku: "SOSICO-Matte Coat 2K™",
        productSlug: "sosico-matte-coat-2k",
        thickness: "0.05 mm",
        weight: 0.4,
        consumption: "0.10 – 0.12 kg/m²",
        standard: "EN 13745 · EN 13036-4",
        color: "#3478c4",
        tintable: true,
        viz: "matte",
        role: "Matte, cleanable, broadcast-friendly finish",
        detail: "Aliphatic 2K PU with matting agents; < 10 GU at 60° for glare-free TV lighting.",
      },
      {
        id: "i-line",
        name: "Game Line Marking",
        sku: "SOSICO-PU Line™",
        productSlug: "sosico-pu-line",
        thickness: "50 mm / 40 mm lines",
        weight: 0.35,
        consumption: "≈ 12 – 15 running m / kg",
        standard: "FIBA · BWF Laws of Badminton",
        color: "#f8fafc",
        viz: "line",
        role: "Multi-sport line set",
        detail: "Flexible 2K PU line enamel, colour-coded per sport.",
      },
    ],
  },
];

export const courtPalettes = [
  { name: "Hard Court Blue / Green", top: "#1c4f9c", surround: "#2f6b45", note: "Classic North-American hard-court pairing" },
  { name: "True Blue Pro", top: "#1d5fb8", surround: "#173f7a", note: "Bright broadcast blue, high ball contrast" },
  { name: "Clay Terracotta", top: "#c4572f", surround: "#a8452a", note: "Clay-look acrylic for European-style courts" },
  { name: "Lawn Green", top: "#3c7a3a", surround: "#2c5c2c", note: "Grass-inspired tone, low glare" },
  { name: "Pickleball Purple", top: "#5b3f99", surround: "#1f6b4a", note: "High-contrast pickleball kitchen layout" },
  { name: "Athletics Red", top: "#c4472f", surround: "#2f6b45", note: "Traditional track brick-red" },
];

export function getSystem(id: string) {
  return systems.find((s) => s.id === id) ?? systems[0];
}
