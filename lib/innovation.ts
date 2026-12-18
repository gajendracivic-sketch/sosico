/**
 * Innovation pipeline. Every item carries an honest `stage` — nothing here is
 * presented as a product on sale today. Update stages as R&D progresses, and
 * verify the "India gap" statements against current market data before using
 * them in a Startup India / DPIIT application.
 */
export type Stage = "Concept" | "R&D" | "Lab trials" | "Pilot";

export type Innovation = {
  slug: string;
  name: string;
  category: string;
  stage: Stage;
  icon: "sun" | "leaf" | "recycle" | "roll" | "droplet" | "moon" | "shield" | "cloud" | "track" | "layers" | "turf" | "palette";
  problem: string;
  solution: string;
  indiaGap: string;
  targets: string[];
  sdg: string[];
};

export const stageOrder: Stage[] = ["Concept", "R&D", "Lab trials", "Pilot"];

export const innovations: Innovation[] = [
  {
    slug: "full-pur",
    name: "SOSICO Full-PUR Pro™",
    category: "Seamless Full-PUR competition track system",
    stage: "Pilot",
    icon: "track",
    problem:
      "Full-PUR (solid, non-porous) tracks are the premium construction for competition stadiums, but in India the complete system is usually imported and installed by overseas brands at high cost.",
    solution:
      "A complete, single-source Full-PUR system made in India: PU primer, self-levelling solid PU base layer, structured PU top layer with virgin EPDM, and PU line paint — all chemically matched.",
    indiaGap: "Complete Full-PUR competition track systems are largely imported; Indian projects mostly use spray-coat or sandwich tracks.",
    targets: ["World Athletics track & runway performance range", "Seamless, impermeable, low-maintenance surface", "Lower cost than imported systems"],
    sdg: ["SDG 9 · Industry & innovation", "SDG 3 · Health", "SDG 8 · Decent work"],
  },
  {
    slug: "colour-track",
    name: "SOSICO ChromaTrack™",
    category: "Aliphatic full-colour track wear layer",
    stage: "R&D",
    icon: "palette",
    problem: "Blue, grey and custom-colour tracks fade or yellow quickly when built with standard aromatic PU.",
    solution: "A UV-stable aliphatic PU wear layer and coloured EPDM combination that keeps bright stadium colours true for years.",
    indiaGap: "UV-stable colour track wear layers for blue / designer tracks are mostly imported speciality products.",
    targets: ["Non-yellowing under Indian UV", "Custom stadium colours", "Spike-resistant wear layer"],
    sdg: ["SDG 9 · Industry & innovation", "SDG 12 · Responsible production"],
  },
  {
    slug: "combi-elastic",
    name: "SOSICO CombiFlex™",
    category: "Combi-elastic indoor PU sports floor",
    stage: "R&D",
    icon: "layers",
    problem: "Multi-sport indoor halls need both area-elastic comfort for basketball and point-elastic response for badminton and volleyball.",
    solution: "A layered indoor system combining a load-spreading PU layer over an elastic pad, finished with matte PU — one seamless floor for many sports.",
    indiaGap: "Combi-elastic seamless indoor systems are mostly specified as imported brands for national-level arenas.",
    targets: ["EN 14904 performance for multi-sport", "Seamless & hygienic", "Indian-made at lower cost"],
    sdg: ["SDG 3 · Health", "SDG 4 · Quality education"],
  },
  {
    slug: "e-layer",
    name: "SOSICO E-Layer™",
    category: "In-situ elastic layer for artificial turf",
    stage: "Concept",
    icon: "turf",
    problem: "Hockey and football turf need a shock-absorbing layer underneath; prefabricated pads are usually imported.",
    solution: "A machine-laid rubber-and-PU elastic layer poured on site under synthetic turf, giving consistent shock absorption across the pitch.",
    indiaGap: "In-situ elastic layers for turf pitches are typically installed with imported binders and pads.",
    targets: ["Shock absorption for FIH / FIFA turf systems", "Seamless, permeable base", "Long life under turf replacement"],
    sdg: ["SDG 3 · Health", "SDG 11 · Sustainable cities"],
  },
  {
    slug: "coolcourt",
    name: "SOSICO CoolCourt™",
    category: "Solar-reflective acrylic colour coat",
    stage: "R&D",
    icon: "sun",
    problem:
      "Dark acrylic courts in Indian summers get hot enough to cut playing hours, stress players and age the coating faster.",
    solution:
      "A colour coat using infrared-reflective (cool) pigments that keeps the court's visible colour but reflects more of the sun's heat-carrying near-infrared energy.",
    indiaGap: "Cool-pigment sports coatings are rarely offered for Indian courts; most available options are imported.",
    targets: ["Same visible colour, higher solar reflectance", "Lower surface temperature vs. standard colour coat", "Longer colour life under UV"],
    sdg: ["SDG 3 · Health", "SDG 11 · Sustainable cities", "SDG 13 · Climate action"],
  },
  {
    slug: "biobind",
    name: "SOSICO BioBind™",
    category: "Castor-oil based polyurethane binder",
    stage: "Lab trials",
    icon: "leaf",
    problem: "PU binders for tracks and rubber surfaces depend almost entirely on petroleum-based polyols, much of it imported.",
    solution:
      "A 1K moisture-curing binder that replaces part of the petrochemical polyol with castor-oil polyol — a crop grown widely in Rajasthan and Gujarat.",
    indiaGap: "India is a leading castor producer, yet bio-based PU binders for sports surfaces are not commonly manufactured here.",
    targets: ["Measurable bio-based content", "Tensile & elongation to EN 14877 levels", "Farm-linked local raw material"],
    sdg: ["SDG 9 · Industry & innovation", "SDG 12 · Responsible production", "SDG 8 · Rural income"],
  },
  {
    slug: "rebounce",
    name: "SOSICO ReBounce™",
    category: "Cushion coat with recycled rubber",
    stage: "Pilot",
    icon: "recycle",
    problem: "End-of-life tyres and used sports balls end up in landfills or are burned.",
    solution:
      "Acrylic cushion coats that use finely graded recycled rubber as the elastic filler, giving joint-friendly courts a circular-economy story.",
    indiaGap: "Recycled-content cushioned acrylic systems are uncommon in India; cushioned courts are mostly built with imported systems.",
    targets: ["Recycled rubber content declared per batch", "Force reduction on par with virgin cushion", "Lower embodied carbon"],
    sdg: ["SDG 12 · Responsible production", "SDG 13 · Climate action"],
  },
  {
    slug: "prefab-track",
    name: "SOSICO PrefabTrack™",
    category: "Prefabricated rubber running-track rolls",
    stage: "Concept",
    icon: "roll",
    problem: "In-situ tracks depend on weather and on-site mixing, so quality varies from site to site.",
    solution:
      "Factory-made, calendered rubber track rolls with uniform thickness and texture, bonded on site with SOSICO adhesive.",
    indiaGap: "Prefabricated competition track rolls are essentially an imported product category in India today.",
    targets: ["Factory-controlled thickness tolerance", "Faster, weather-independent installation", "World Athletics performance range"],
    sdg: ["SDG 9 · Industry & innovation", "SDG 3 · Health"],
  },
  {
    slug: "aquapu",
    name: "SOSICO AquaPU™",
    category: "Water-based aliphatic PU top coat",
    stage: "Lab trials",
    icon: "droplet",
    problem: "Solvent-borne PU top coats release VOCs inside closed sports halls and schools during application.",
    solution: "A waterborne, non-yellowing aliphatic PU wear coat with matte anti-glare finish for indoor PU and wooden floors.",
    indiaGap: "High-performance waterborne sports top coats are largely sourced from overseas suppliers.",
    targets: ["Very low VOC", "Matte, low specular reflection", "Abrasion resistance for multi-sport halls"],
    sdg: ["SDG 3 · Health", "SDG 12 · Responsible production"],
  },
  {
    slug: "monsoon-cure",
    name: "SOSICO MonsoonCure™",
    category: "Fast rain-resistance acrylic system",
    stage: "R&D",
    icon: "cloud",
    problem: "Monsoon showers wash out fresh acrylic coats, delaying projects across India for months every year.",
    solution: "Acrylic chemistry tuned for early rain resistance, so coats can survive a passing shower soon after application.",
    indiaGap: "Courts in India are coated with general-purpose systems that are not designed around monsoon working windows.",
    targets: ["Early rain resistance after application", "More working days in the monsoon season", "No loss of bond or colour"],
    sdg: ["SDG 9 · Industry & innovation", "SDG 8 · Decent work"],
  },
  {
    slug: "glowline",
    name: "SOSICO GlowLine™",
    category: "Photoluminescent safety line paint",
    stage: "Concept",
    icon: "moon",
    problem: "Jogging tracks, parks and community courts are poorly lit after sunset, which creates safety risks.",
    solution: "Line and edge-marking paint with long-afterglow pigments that charge in daylight and glow at dusk.",
    indiaGap: "Glow-in-the-dark marking for recreational sports surfaces is not commonly manufactured in India.",
    targets: ["Hours of visible afterglow", "Recreational and park use (not competition lines)", "Weather-resistant binder"],
    sdg: ["SDG 11 · Safe public spaces", "SDG 7 · Energy saving"],
  },
  {
    slug: "shieldcoat",
    name: "SOSICO ShieldCoat™",
    category: "Antimicrobial indoor sports finish",
    stage: "Concept",
    icon: "shield",
    problem: "School halls, gyms and multi-purpose courts see heavy daily use and need easy-to-sanitise surfaces.",
    solution: "A clear protective finish for indoor PU floors with an antimicrobial additive and a seamless, cleanable surface.",
    indiaGap: "Antimicrobial sports-floor finishes are mostly imported specialities.",
    targets: ["Antimicrobial efficacy tested to ISO 22196", "No change in grip or ball bounce", "Compatible with SOSICO indoor PU"],
    sdg: ["SDG 3 · Health", "SDG 4 · Quality education"],
  },
];

export const makeInIndia = [
  { k: "Import substitution", v: "Targeting sports-surface materials that Indian projects mostly import today." },
  { k: "Local raw materials", v: "Castor oil, recycled tyre rubber and Indian mineral fillers in our development roadmap." },
  { k: "Rural manufacturing", v: "Factory at RIICO Reengus, District Sikar — skilled jobs outside the big metros." },
  { k: "Export ready", v: "Products engineered to international federation criteria for GCC, Africa and Asia markets." },
];
