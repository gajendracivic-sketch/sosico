export type DivisionCode = "A" | "B" | "C";

export type SwatchKind =
  | "primer"
  | "paste"
  | "filler"
  | "cushion-coarse"
  | "cushion-fine"
  | "color"
  | "gloss"
  | "line"
  | "pu-clear"
  | "pu-amber"
  | "pu-level"
  | "pu-spray"
  | "pu-cast"
  | "pu-matte"
  | "sbr"
  | "epdm"
  | "shockpad";

export type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  division: DivisionCode;
  name: string;
  sku: string;
  category: string;
  chemistry: string;
  summary: string;
  swatch: SwatchKind;
  swatchColor: string;
  solids: string;
  viscosity: string;
  packaging: string;
  mixRatio: string;
  coverage: string;
  application: string;
  cure: string;
  standards: string[];
  specs: Spec[];
  /** Systems + layer ids this product appears in (lib/systems.ts) */
  layerRefs: { systemId: string; layerId: string }[];
  /** Density (kg/L) for litre/drum conversions */
  density?: number;
  packType: "drum" | "bag" | "roll";
};

export const products: Product[] = [
  // ───────────────────────────── DIVISION A ─────────────────────────────
  {
    slug: "sosico-prime",
    division: "A",
    name: "SOSICO-Prime™",
    sku: "SA-101",
    category: "Concrete Epoxy / Acrylic Primer",
    chemistry: "Waterborne epoxy-modified acrylic copolymer",
    summary:
      "Deep-penetrating bond coat that consolidates laitance, seals capillaries against rising vapour and anchors every acrylic coat above it.",
    swatch: "primer",
    swatchColor: "#c9b98a",
    solids: "32 ± 2 % by weight",
    viscosity: "800 – 1,500 cP (Brookfield RVT, Sp 3 @ 20 rpm)",
    packaging: "20 L pail · 200 L drum",
    mixRatio: "1 : 1 with potable water",
    coverage: "0.10 – 0.15 kg/m² (concentrate)",
    application: "Roller or soft squeegee onto SSD-dry, broom-finished concrete",
    cure: "Tack-free 60 min @ 30 °C · recoat 4 h",
    standards: ["ASTM D4541", "ASTM D2369"],
    specs: [
      { label: "pH", value: "8.0 – 9.0" },
      { label: "Density", value: "1.04 kg/L" },
      { label: "Pull-off adhesion", value: "≥ 1.5 MPa (substrate failure)" },
      { label: "VOC", value: "< 30 g/L" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-1" },
      { systemId: "acrylic-5", layerId: "a5-1" },
    ],
    density: 1.04,
    packType: "drum",
  },
  {
    slug: "sosico-patch",
    division: "A",
    name: "SOSICO-Patch™",
    sku: "SA-102",
    category: "Elastomeric Acrylic Crack & Birdbath Filler",
    chemistry: "Elastomeric 100 % acrylic binder, cement-modifiable",
    summary:
      "Trowel-grade patching binder for hairline cracks, depressions and birdbaths. Mixed with Portland cement and sand for deeper depressions, used neat for flexible crack bridging.",
    swatch: "paste",
    swatchColor: "#7d828c",
    solids: "58 ± 2 % by weight",
    viscosity: "Paste — 45,000 – 60,000 cP (Brookfield, Sp 6 @ 10 rpm)",
    packaging: "20 L pail · 50 L drum",
    mixRatio: "1 binder : 0.5 OPC 53 : 3 sand (by volume) for birdbaths",
    coverage: "≈ 2.0 kg/m² per mm depth (mixed)",
    application: "Steel trowel / straight-edge screed; feather edges",
    cure: "Overcoat 12 – 24 h depending on depth",
    standards: ["ASTM D412 elongation", "ASTM C109"],
    specs: [
      { label: "Elongation (neat film)", value: "≥ 250 %" },
      { label: "Crack bridging", value: "Up to 3 mm (with reinforcing fabric)" },
      { label: "Birdbath correction", value: "Up to 12 mm per lift" },
      { label: "Density", value: "1.35 kg/L" },
    ],
    layerRefs: [{ systemId: "acrylic-8", layerId: "a8-2" }],
    density: 1.35,
    packType: "drum",
  },
  {
    slug: "sosico-resurfacer",
    division: "A",
    name: "SOSICO-Resurfacer™",
    sku: "SA-103",
    category: "High-Solids Acrylic Base Filler Coat",
    chemistry: "100 % acrylic emulsion with mineral fillers",
    summary:
      "Sand-fillable acrylic base coat that closes porous concrete and asphalt, producing a uniform, ridge-free foundation for cushion or colour coats.",
    swatch: "filler",
    swatchColor: "#5f6672",
    solids: "62 ± 2 % by weight",
    viscosity: "8,000 – 12,000 cP (Brookfield RVT, Sp 5 @ 20 rpm)",
    packaging: "20 L pail · 200 L drum",
    mixRatio: "100 kg concentrate : 40 – 60 kg 60/80 mesh silica : 15 – 20 L water",
    coverage: "0.25 – 0.35 kg/m² per coat (concentrate)",
    application: "50 – 60 cm rubber squeegee, 1 – 2 coats at 90°",
    cure: "Recoat 2 – 4 h @ 25 °C",
    standards: ["ASTM D2697", "ASTM D4060"],
    specs: [
      { label: "Volume solids", value: "≥ 45 %" },
      { label: "Density", value: "1.45 kg/L" },
      { label: "Min. application temp.", value: "10 °C and rising" },
      { label: "Colour", value: "Neutral grey / black" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-2" },
      { systemId: "acrylic-5", layerId: "a5-2" },
      { systemId: "acrylic-5", layerId: "a5-3" },
    ],
    density: 1.45,
    packType: "drum",
  },
  {
    slug: "sosico-cushion-coarse",
    division: "A",
    name: "SOSICO-Cushion Coarse™",
    sku: "SA-104",
    category: "0.5 – 1.0 mm SBR/EPDM Cushion Coat",
    chemistry: "Acrylic latex loaded with graded SBR/EPDM granules",
    summary:
      "The structural cushion of a cushioned acrylic court. Builds 0.5 mm per pass of resilient rubber mass to cut impact forces on knees and ankles.",
    swatch: "cushion-coarse",
    swatchColor: "#2b2d31",
    solids: "56 ± 2 % by weight",
    viscosity: "18,000 – 25,000 cP (Brookfield RVT, Sp 6 @ 20 rpm)",
    packaging: "200 L drum · 50 L drum",
    mixRatio: "Ready-to-use; max. 5 % water in hot weather",
    coverage: "0.70 – 0.80 kg/m² per coat · 3 coats",
    application: "Rubber squeegee, each coat at 90° to the previous",
    cure: "Recoat 4 – 6 h @ 25 °C",
    standards: ["EN 14808", "ASTM F2772"],
    specs: [
      { label: "Granule size", value: "0.5 – 1.0 mm SBR/EPDM" },
      { label: "Dry film / coat", value: "≈ 0.50 mm" },
      { label: "Density", value: "1.12 kg/L" },
      { label: "Contribution to FR", value: "≈ 4 – 5 % per coat" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-3" },
      { systemId: "acrylic-8", layerId: "a8-4" },
      { systemId: "acrylic-8", layerId: "a8-5" },
    ],
    density: 1.12,
    packType: "drum",
  },
  {
    slug: "sosico-cushion-fine",
    division: "A",
    name: "SOSICO-Cushion Fine™",
    sku: "SA-105",
    category: "0.2 – 0.5 mm Micro-Rubber Cushion Coat",
    chemistry: "Acrylic latex with micronised rubber",
    summary:
      "Closes the coarse cushion texture and restores planarity, giving the colour coat a tight, even surface to lay on.",
    swatch: "cushion-fine",
    swatchColor: "#46494f",
    solids: "54 ± 2 % by weight",
    viscosity: "12,000 – 18,000 cP (Brookfield RVT, Sp 5 @ 20 rpm)",
    packaging: "200 L drum · 50 L drum",
    mixRatio: "Ready-to-use",
    coverage: "0.40 – 0.50 kg/m² per coat · 2 coats",
    application: "Rubber squeegee, at 90° per coat",
    cure: "Recoat 3 – 4 h @ 25 °C",
    standards: ["EN 12235", "EN 14808"],
    specs: [
      { label: "Granule size", value: "0.2 – 0.5 mm" },
      { label: "Dry film / coat", value: "≈ 0.30 mm" },
      { label: "Density", value: "1.15 kg/L" },
      { label: "Surface texture", value: "Closed, uniform" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-6" },
      { systemId: "acrylic-8", layerId: "a8-7" },
    ],
    density: 1.15,
    packType: "drum",
  },
  {
    slug: "sosico-color-pro",
    division: "A",
    name: "SOSICO-Color Pro™",
    sku: "SA-106",
    category: "UV-Stabilised Textured Acrylic Colour Coat — ITF Pace 1 – 5",
    chemistry: "100 % acrylic, rutile TiO₂ & inorganic pigments, calibrated silica",
    summary:
      "The playing surface. Factory-tinted, lead-free colour with controlled silica loading so the court can be tuned from ITF Category 1 (slow) to Category 5 (fast).",
    swatch: "color",
    swatchColor: "#1c4f9c",
    solids: "55 ± 2 % by weight",
    viscosity: "6,000 – 9,000 cP (Brookfield RVT, Sp 4 @ 20 rpm)",
    packaging: "20 L pail · 200 L drum",
    mixRatio: "100 kg : 30 – 50 kg silica (pace-dependent) : 20 – 25 L water",
    coverage: "0.20 – 0.25 kg/m² per coat · 2 coats",
    application: "Soft-rubber squeegee, final pass in court length direction",
    cure: "Play-ready 24 h · full cure 7 days",
    standards: ["ITF CS 01/02", "ASTM G154", "EN 13036-4"],
    specs: [
      { label: "ITF pace", value: "Category 1 – 5 (CPR 24 – 45+)" },
      { label: "UV fastness", value: "ΔE < 3 after 1,000 h QUV-A" },
      { label: "Heavy metals", value: "Lead / chrome free" },
      { label: "Colours", value: "800+ RAL & court shades" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-8" },
      { systemId: "acrylic-5", layerId: "a5-4" },
      { systemId: "acrylic-5", layerId: "a5-5" },
    ],
    density: 1.38,
    packType: "drum",
  },
  {
    slug: "sosico-topseal",
    division: "A",
    name: "SOSICO-TopSeal™",
    sku: "SA-107",
    category: "Non-Textured UV Finish Coat",
    chemistry: "Cross-linking acrylic with HALS UV absorbers",
    summary:
      "Clear-to-tinted, non-textured finish that refreshes colour depth, improves cleanability and adds a sacrificial UV shield on resurfacing projects.",
    swatch: "gloss",
    swatchColor: "#2a5aa8",
    solids: "42 ± 2 % by weight",
    viscosity: "1,500 – 3,000 cP (Brookfield RVT, Sp 3 @ 20 rpm)",
    packaging: "20 L pail · 200 L drum",
    mixRatio: "Up to 10 % water",
    coverage: "0.12 – 0.15 kg/m²",
    application: "Soft squeegee or 9 mm nap roller",
    cure: "Recoat 2 h · traffic 24 h",
    standards: ["ASTM G154", "ASTM D523"],
    specs: [
      { label: "Gloss (60°)", value: "15 – 25 GU (satin)" },
      { label: "Density", value: "1.10 kg/L" },
      { label: "UV package", value: "HALS + benzotriazole" },
      { label: "Use", value: "Resurfacing, refurbishment" },
    ],
    layerRefs: [{ systemId: "acrylic-8", layerId: "a8-8" }],
    density: 1.1,
    packType: "drum",
  },
  {
    slug: "sosico-line",
    division: "A",
    name: "SOSICO-Line™",
    sku: "SA-108",
    category: "High-Opacity Non-Slip Line Marking Paint",
    chemistry: "100 % acrylic with TiO₂ and micro-silica",
    summary:
      "Crisp, bright white or colour line paint that matches the slip resistance of the textured colour coat — no slippery lines.",
    swatch: "line",
    swatchColor: "#f8fafc",
    solids: "60 ± 2 % by weight",
    viscosity: "3,000 – 5,000 cP (Brookfield RVT, Sp 4 @ 20 rpm)",
    packaging: "5 L · 20 L pail",
    mixRatio: "Ready-to-use",
    coverage: "≈ 1 L per 90 running m @ 50 mm",
    application: "Mask with tape, seal edge with primer, 2 coats by brush/roller",
    cure: "Remove tape after 30 min · traffic 12 h",
    standards: ["EN 13036-4", "ITF Rules of Tennis"],
    specs: [
      { label: "Hiding power", value: "≥ 98 % contrast ratio" },
      { label: "Density", value: "1.40 kg/L" },
      { label: "Colours", value: "White, yellow, plus custom" },
      { label: "Skid value", value: "Matches colour coat ± 5 BPN" },
    ],
    layerRefs: [
      { systemId: "acrylic-8", layerId: "a8-line" },
      { systemId: "acrylic-5", layerId: "a5-line" },
    ],
    density: 1.4,
    packType: "drum",
  },

  // ───────────────────────────── DIVISION B ─────────────────────────────
  {
    slug: "sosico-pu-prime",
    division: "B",
    name: "SOSICO-PU Prime™",
    sku: "SB-201",
    category: "1K Moisture-Cure PU Primer",
    chemistry: "Solvent-borne MDI pre-polymer",
    summary:
      "Low-viscosity primer that wicks deep into asphalt and concrete, consolidating dust and giving PU binders a chemical anchor.",
    swatch: "pu-amber",
    swatchColor: "#b5893b",
    solids: "35 ± 2 % by weight",
    viscosity: "50 – 150 mPa·s @ 25 °C",
    packaging: "20 kg pail · 200 kg drum",
    mixRatio: "1K — ready-to-use",
    coverage: "0.15 – 0.25 kg/m²",
    application: "Low-pressure spray or roller",
    cure: "Tack-free 2 – 4 h · overcoat within 24 h",
    standards: ["ASTM D4541", "EN 1542"],
    specs: [
      { label: "NCO content", value: "4 – 6 %" },
      { label: "Density", value: "1.02 kg/L" },
      { label: "Flash point", value: "> 23 °C" },
      { label: "Substrate", value: "Asphalt, concrete, old PU" },
    ],
    layerRefs: [
      { systemId: "track-13", layerId: "t-1" },
      { systemId: "indoor-7-2", layerId: "i-1" },
    ],
    density: 1.02,
    packType: "drum",
  },
  {
    slug: "sosico-bind-1k",
    division: "B",
    name: "SOSICO-Bind 1K™",
    sku: "SB-202",
    category: "Aromatic & Aliphatic Moisture-Cure PU Binder",
    chemistry: "MDI pre-polymer (aromatic) / HDI-IPDI (aliphatic, UV-stable)",
    summary:
      "100 % solids binder for SBR base mats, EPDM wet-pour, shock-pad adhesion and in-situ playground surfacing. Aliphatic grade keeps bright EPDM colours from yellowing.",
    swatch: "pu-clear",
    swatchColor: "#d9a441",
    solids: "100 %",
    viscosity: "3,000 – 5,000 mPa·s @ 25 °C (aromatic)",
    packaging: "200 kg drum · 1,000 kg IBC",
    mixRatio: "SBR : binder 100 : 18 – 20 · EPDM : binder 100 : 20 – 22",
    coverage: "1.4 kg/m² in a 10 mm SBR base mat",
    application: "Forced-action mixer, laser-guided paver or trowel",
    cure: "Walkable 12 – 16 h · full cure 72 h",
    standards: ["EN 14877", "EN 12230"],
    specs: [
      { label: "NCO content", value: "9 – 11 % (aromatic)" },
      { label: "Density", value: "1.10 kg/L" },
      { label: "Pot life", value: "40 – 60 min @ 25 °C, 60 % RH" },
      { label: "Grades", value: "Aromatic · Aliphatic UV-stable" },
    ],
    layerRefs: [
      { systemId: "track-13", layerId: "t-2" },
      { systemId: "indoor-7-2", layerId: "i-2" },
    ],
    density: 1.1,
    packType: "drum",
  },
  {
    slug: "sosico-level-2k",
    division: "B",
    name: "SOSICO-Level 2K™",
    sku: "SB-203",
    category: "Self-Levelling Indoor PU Base Resin (Part A + B)",
    chemistry: "Polyether polyol (A) + modified MDI (B)",
    summary:
      "Pourable, self-levelling polyurethane that creates the seamless, point-elastic wear body of indoor sports floors and the pore-seal scratch coat beneath it.",
    swatch: "pu-level",
    swatchColor: "#2b6cb0",
    solids: "≥ 98 %",
    viscosity: "Mixed: 2,500 – 4,000 mPa·s @ 25 °C",
    packaging: "Kit: 24 kg A + 6 kg B · 200 kg + 50 kg drums",
    mixRatio: "A : B = 4 : 1 by weight",
    coverage: "1.4 kg/m² per mm · 2.8 kg/m² @ 2 mm",
    application: "Pour, spread with pin-rake, de-aerate with spike roller",
    cure: "Pot life 25 – 35 min · walkable 24 h · play 7 days",
    standards: ["EN 14904", "ISO 868 Shore A"],
    specs: [
      { label: "Hardness", value: "Shore A 55 – 65" },
      { label: "Tensile strength", value: "≥ 2.0 MPa (ISO 37)" },
      { label: "Elongation", value: "≥ 150 %" },
      { label: "Density (mixed)", value: "1.40 kg/L" },
    ],
    layerRefs: [
      { systemId: "indoor-7-2", layerId: "i-3" },
      { systemId: "indoor-7-2", layerId: "i-4" },
    ],
    density: 1.4,
    packType: "drum",
  },
  {
    slug: "sosico-spray-2k",
    division: "B",
    name: "SOSICO-Spray 2K™",
    sku: "SB-204",
    category: "Thixotropic Structural Track Spray Coat (Part A + B)",
    chemistry: "Thixotropic polyol (A) + MDI (B) with fumed silica",
    summary:
      "Sag-resistant 2K PU that is sprayed with 0.5 – 1.5 mm EPDM to create the textured structural top of spray-coat tracks, or trowelled as a pore-sealer on sandwich systems.",
    swatch: "pu-spray",
    swatchColor: "#c4472f",
    solids: "≥ 97 %",
    viscosity: "Thixotropic — 8,000 – 12,000 mPa·s (mixed, static)",
    packaging: "Kit: 20 kg A + 5 kg B · 200 kg + 50 kg drums",
    mixRatio: "A : B = 4 : 1 · resin : EPDM 1 : 1 (spray coat)",
    coverage: "1.0 kg/m² pore seal · 1.5 kg/m² + EPDM per spray pass",
    application: "Airless spray with granule hopper, or notched trowel",
    cure: "Pot life 30 – 40 min · recoat 6 – 12 h",
    standards: ["World Athletics", "EN 13036-4"],
    specs: [
      { label: "Sag resistance", value: "No sag at 2 mm on 1 % slope" },
      { label: "Density (mixed)", value: "1.35 kg/L" },
      { label: "Hardness", value: "Shore A 50 – 60" },
      { label: "Use", value: "Spray-coat & pore-seal" },
    ],
    layerRefs: [{ systemId: "track-13", layerId: "t-3" }],
    density: 1.35,
    packType: "drum",
  },
  {
    slug: "sosico-cast-full-pur",
    division: "B",
    name: "SOSICO-Cast Full-PUR™",
    sku: "SB-205",
    category: "Olympic-Grade 100 % Solid PU Casting Resin",
    chemistry: "Solvent-free 2K polyurethane elastomer, pigmented",
    summary:
      "Competition-grade casting resin for sandwich and Full-PUR (solid) running tracks. Self-levels to a dense, spike-resistant elastomer and accepts a virgin EPDM broadcast.",
    swatch: "pu-cast",
    swatchColor: "#c4472f",
    solids: "100 %",
    viscosity: "Mixed: 3,000 – 5,000 mPa·s @ 25 °C",
    packaging: "Kit: 25 kg A + 5 kg B · 250 kg + 50 kg drums",
    mixRatio: "A : B = 5 : 1 by weight",
    coverage: "1.4 kg/m² per mm · 3.4 kg/m² @ 2.5 mm",
    application: "Pour and spread with notched squeegee; broadcast EPDM while wet",
    cure: "Pot life 20 – 30 min · walkable 24 h · competition 7 days",
    standards: ["World Athletics", "EN 12230", "EN 14877"],
    specs: [
      { label: "Tensile strength", value: "≥ 1.0 MPa (EN 12230)" },
      { label: "Elongation at break", value: "≥ 100 %" },
      { label: "Hardness", value: "Shore A 55 – 60" },
      { label: "Colours", value: "Brick red, blue, green, grey" },
    ],
    layerRefs: [{ systemId: "track-13", layerId: "t-4" }],
    density: 1.45,
    packType: "drum",
  },
  {
    slug: "sosico-matte-coat-2k",
    division: "B",
    name: "SOSICO-Matte Coat 2K™",
    sku: "SB-206",
    category: "Aliphatic Anti-Glare Indoor Wear Layer",
    chemistry: "Waterborne aliphatic 2K PU with silica matting",
    summary:
      "Non-yellowing, low-gloss protective top coat for indoor PU floors. Cuts glare under arena lighting and makes daily cleaning easy.",
    swatch: "pu-matte",
    swatchColor: "#3478c4",
    solids: "50 ± 2 %",
    viscosity: "300 – 600 mPa·s @ 25 °C (mixed)",
    packaging: "Kit: 10 kg A + 2.5 kg B",
    mixRatio: "A : B = 4 : 1 by weight",
    coverage: "0.10 – 0.12 kg/m² per coat",
    application: "Short-nap roller in two crossed passes",
    cure: "Pot life 2 h · recoat 6 h · play 72 h",
    standards: ["EN 13745", "EN 13036-4", "ASTM D4060"],
    specs: [
      { label: "Gloss (60°)", value: "< 10 GU" },
      { label: "Specular reflection", value: "≤ 30 % @ 85°" },
      { label: "Taber (CS-10, 1000 cyc)", value: "< 40 mg" },
      { label: "VOC", value: "< 60 g/L" },
    ],
    layerRefs: [{ systemId: "indoor-7-2", layerId: "i-5" }],
    density: 1.15,
    packType: "drum",
  },
  {
    slug: "sosico-pu-line",
    division: "B",
    name: "SOSICO-PU Line™",
    sku: "SB-207",
    category: "Flexible 2K Polyurethane Line Enamel",
    chemistry: "Aliphatic 2K polyurethane",
    summary:
      "Elastic line enamel that moves with PU surfaces without cracking, resisting spike wear on tracks and scuffing on indoor courts.",
    swatch: "line",
    swatchColor: "#f8fafc",
    solids: "65 ± 2 %",
    viscosity: "1,500 – 2,500 mPa·s @ 25 °C",
    packaging: "Kit: 4 kg A + 1 kg B",
    mixRatio: "A : B = 4 : 1 by weight",
    coverage: "≈ 12 – 15 running m / kg @ 50 mm",
    application: "Line-marking machine, brush or roller between masking",
    cure: "Tape removal 1 h · traffic 24 h",
    standards: ["World Athletics Facilities Manual", "FIBA", "BWF"],
    specs: [
      { label: "Elongation", value: "≥ 80 %" },
      { label: "Colours", value: "White, yellow, blue, red, green" },
      { label: "Hiding", value: "≥ 98 % contrast ratio" },
      { label: "Density", value: "1.30 kg/L" },
    ],
    layerRefs: [
      { systemId: "track-13", layerId: "t-line" },
      { systemId: "indoor-7-2", layerId: "i-line" },
    ],
    density: 1.3,
    packType: "drum",
  },

  // ───────────────────────────── DIVISION C ─────────────────────────────
  {
    slug: "sosico-sbr",
    division: "C",
    name: "SOSICO-SBR™",
    sku: "SC-301",
    category: "1 – 4 mm Recycled Styrene-Butadiene Rubber Granules",
    chemistry: "Cryogenic / ambient-ground SBR from end-of-life tyres",
    summary:
      "Clean, graded black SBR for in-situ base mats, shock layers and artificial-turf infill. Steel and fibre extracted, dust-screened for consistent binder demand.",
    swatch: "sbr",
    swatchColor: "#1e1f22",
    solids: "—",
    viscosity: "—",
    packaging: "25 kg bag · 1,000 kg jumbo bag",
    mixRatio: "100 : 18 – 20 with SOSICO-Bind 1K™",
    coverage: "≈ 0.70 kg/m² per mm (bound)",
    application: "Mix with binder in forced-action mixer, pave or trowel",
    cure: "—",
    standards: ["EN 14877", "REACH Annex XVII PAH"],
    specs: [
      { label: "Grading", value: "1 – 4 mm (also 0.5 – 1.5, 2 – 4)" },
      { label: "Free steel", value: "< 0.01 %" },
      { label: "Free textile", value: "< 0.5 %" },
      { label: "Moisture", value: "< 1 %" },
    ],
    layerRefs: [{ systemId: "track-13", layerId: "t-2" }],
    packType: "bag",
  },
  {
    slug: "sosico-epdm-virgin",
    division: "C",
    name: "SOSICO-EPDM Virgin™",
    sku: "SC-302",
    category: "Coloured Virgin EPDM Granules — 20 %+ Polymer",
    chemistry: "Peroxide-cured EPDM compound, ≥ 20 % EPDM polymer",
    summary:
      "Colour-fast EPDM for track broadcast, spray coats and wet-pour playgrounds. High polymer content means real elasticity, low odour and no chalking.",
    swatch: "epdm",
    swatchColor: "#c4472f",
    solids: "—",
    viscosity: "—",
    packaging: "25 kg bag · 1,000 kg jumbo bag",
    mixRatio: "100 : 20 – 22 with aliphatic SOSICO-Bind 1K™",
    coverage: "1.8 kg/m² broadcast (1 – 3.5 mm) on cast tracks",
    application: "Broadcast to refusal, spray hopper, or trowelled wet-pour",
    cure: "—",
    standards: ["EN 71-3", "REACH", "World Athletics"],
    specs: [
      { label: "Gradings", value: "0.5 – 1.5 · 1 – 3.5 · 1 – 4 mm" },
      { label: "Polymer content", value: "≥ 20 % EPDM" },
      { label: "Hardness", value: "Shore A 60 ± 5" },
      { label: "Tensile / elongation", value: "≥ 4 MPa / ≥ 300 %" },
    ],
    layerRefs: [{ systemId: "track-13", layerId: "t-4" }],
    packType: "bag",
  },
  {
    slug: "sosico-shockpad",
    division: "C",
    name: "SOSICO-ShockPad™",
    sku: "SC-303",
    category: "4 – 10 mm Prefabricated Rubber-PU Underlayment Rolls",
    chemistry: "SBR granules + PU binder, factory-moulded and skived",
    summary:
      "Factory-consistent shock pad rolls for indoor PU floors, cushioned acrylic upgrades and artificial-turf underlays. Uniform density means uniform force reduction across the court.",
    swatch: "shockpad",
    swatchColor: "#26282c",
    solids: "—",
    viscosity: "—",
    packaging: "Rolls 1.25 m wide × 10 – 25 m (thickness-dependent)",
    mixRatio: "Bond with SOSICO-Bind 1K™ @ 0.35 kg/m²",
    coverage: "1 m² roll per m² (+ 3 % seam allowance)",
    application: "Unroll, relax 24 h, bond with notched trowel, roll with 50 kg roller",
    cure: "Adhesive cure 12 – 24 h",
    standards: ["EN 14808", "EN 14809", "EN 15330-4"],
    specs: [
      { label: "Thickness", value: "4 · 6 · 7 · 8 · 10 mm" },
      { label: "Density", value: "650 – 750 kg/m³" },
      { label: "Tensile strength", value: "≥ 0.4 MPa" },
      { label: "Force reduction (7 mm + 2 mm PU)", value: "30 – 35 %" },
    ],
    layerRefs: [{ systemId: "indoor-7-2", layerId: "i-2" }],
    packType: "roll",
  },
];

export const productsByDivision = (d: DivisionCode) => products.filter((p) => p.division === d);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const divisionMeta: Record<
  DivisionCode,
  { title: string; kicker: string; intro: string; accent: string; href: string }
> = {
  A: {
    title: "100 % Acrylic Emulsion Line",
    kicker: "Division A",
    intro:
      "Eight water-based, low-VOC acrylic products that build complete tennis, pickleball, basketball and multi-sport courts — from primer to the final line.",
    accent: "#1c3d8f",
    href: "/products/acrylic-systems",
  },
  B: {
    title: "Polyurethane (PUR) & Elastomeric Line",
    kicker: "Division B",
    intro:
      "Seven MDI- and aliphatic-based PU systems for World Athletics tracks, FIBA / BWF indoor floors and in-situ rubber surfacing.",
    accent: "#d94e34",
    href: "/products/polyurethane-systems",
  },
  C: {
    title: "Synthetic Rubber Granules & Rolls",
    kicker: "Division C",
    intro:
      "Graded SBR, 20 %+ polymer virgin EPDM and prefabricated shock-pad rolls — the elastic heart of every track and cushioned surface.",
    accent: "#0b132b",
    href: "/products/rubber-granules-rolls",
  },
};
