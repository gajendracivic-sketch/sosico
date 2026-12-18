import type { MediaKey } from "./media";

export type Sport = {
  slug: string;
  name: string;
  short: string;
  photo: MediaKey;
  tagline: string;
  intro: string;
  /** Recommended build-ups from lib/systems.ts */
  systemIds: string[];
  /** Recommended products from lib/products.ts */
  productSlugs: string[];
  standards: string[];
  facts: { label: string; value: string }[];
  considerations: { title: string; text: string }[];
};

export const sports: Sport[] = [
  {
    slug: "tennis",
    name: "Tennis Courts",
    short: "Tennis",
    photo: "tennis",
    tagline: "True bounce, tuned pace, joint-friendly cushion.",
    intro:
      "From club courts to tournament venues, SOSICO acrylic systems let you choose the ITF pace category and the level of cushioning — then hold that performance through years of sun and rain.",
    systemIds: ["acrylic-8", "acrylic-5"],
    productSlugs: ["sosico-prime", "sosico-resurfacer", "sosico-cushion-coarse", "sosico-cushion-fine", "sosico-color-pro", "sosico-line"],
    standards: ["ITF Court Pace Rating", "EN 14808 force reduction", "EN 13036-4 slip"],
    facts: [
      { label: "Playing court", value: "23.77 × 10.97 m" },
      { label: "Recommended plot", value: "36.57 × 18.29 m" },
      { label: "Pace categories", value: "ITF Cat. 1 – 5 (slow → fast)" },
      { label: "Typical build-up", value: "8-layer cushioned or 5-layer hard" },
    ],
    considerations: [
      { title: "Choose the pace first", text: "Sand loading in the colour coat sets the Court Pace Rating. Tell us the player level and we tune the top coat to the right ITF category." },
      { title: "Cushion or hard court", text: "Cushion coats reduce joint loading for clubs, academies and senior players; hard courts suit high-traffic public and school courts." },
      { title: "Slope & drainage", text: "A 1:100 single-plane slope and a cured, planar base are what keep birdbaths and cracks away — see our substrate checklist." },
    ],
  },
  {
    slug: "pickleball",
    name: "Pickleball Courts",
    short: "Pickleball",
    photo: "pickleball",
    tagline: "Fast-growing sport, fast-turnaround surfaces.",
    intro:
      "Pickleball needs a consistent, medium-textured surface with sharp kitchen and boundary lines. Convert existing tennis courts or build dedicated pickleball complexes with SOSICO acrylics.",
    systemIds: ["acrylic-5", "acrylic-8"],
    productSlugs: ["sosico-prime", "sosico-resurfacer", "sosico-color-pro", "sosico-topseal", "sosico-line"],
    standards: ["ASTM F2157", "EN 13036-4 slip"],
    facts: [
      { label: "Playing court", value: "13.41 × 6.10 m (44 × 20 ft)" },
      { label: "Recommended area", value: "18.29 × 9.14 m (60 × 30 ft)" },
      { label: "Non-volley zone", value: "2.13 m (7 ft) each side" },
      { label: "Courts per tennis court", value: "Up to 4 (overlay or conversion)" },
    ],
    considerations: [
      { title: "Two-tone layouts", text: "Contrasting kitchen and court colours improve ball visibility and give complexes a strong visual identity." },
      { title: "Overlay on tennis", text: "Our line paints and colour coats let you overlay pickleball lines on existing tennis courts in a contrasting shade." },
      { title: "Quick turnaround", text: "Water-based coats recoat in hours in good weather, so multi-court complexes can open sooner." },
    ],
  },
  {
    slug: "basketball",
    name: "Basketball Courts",
    short: "Basketball",
    photo: "basketball",
    tagline: "Outdoor acrylic or indoor PU — built for the game.",
    intro:
      "Hard-wearing acrylic for outdoor public, school and residential courts, and seamless area-elastic PU for indoor arenas that need FIBA-level shock absorption.",
    systemIds: ["acrylic-5", "indoor-7-2"],
    productSlugs: ["sosico-prime", "sosico-resurfacer", "sosico-color-pro", "sosico-line", "sosico-level-2k", "sosico-shockpad"],
    standards: ["EN 14904 (indoor)", "ASTM F2157 (outdoor)", "FIBA court dimensions"],
    facts: [
      { label: "FIBA court", value: "28 × 15 m" },
      { label: "Outdoor system", value: "5-layer pro acrylic, ≈ 1.0 – 1.2 mm" },
      { label: "Indoor system", value: "7 + 2 mm seamless PU" },
      { label: "Line width", value: "50 mm" },
    ],
    considerations: [
      { title: "Indoor or outdoor", text: "Outdoor courts need UV-stable acrylic; indoor arenas benefit from area-elastic PU with controlled ball rebound." },
      { title: "Heavy traffic", text: "Higher sand loading and an extra colour coat extend the life of busy public courts." },
      { title: "Team colours", text: "Key, centre circle and surround can be finished in any shade from our court palette." },
    ],
  },
  {
    slug: "athletics",
    name: "Running Tracks",
    short: "Athletics",
    photo: "athletics",
    tagline: "Polyurethane track systems built to the specification.",
    intro:
      "Binders, granules and wear layers for in-situ sandwich and spray-coat tracks — the same construction types used for certified competition and training tracks worldwide.",
    systemIds: ["track-13"],
    productSlugs: ["sosico-pu-prime", "sosico-bind-1k", "sosico-sbr", "sosico-cast-full-pur", "sosico-epdm-virgin", "sosico-spray-2k", "sosico-pu-line"],
    standards: ["World Athletics Track & Runway Specification", "EN 14877"],
    facts: [
      { label: "Standard track", value: "400 m, 6 – 8 lanes" },
      { label: "Lane width", value: "1.22 m" },
      { label: "Nominal thickness", value: "13 mm (≥ 10 mm any point)" },
      { label: "Force reduction", value: "35 – 50 %" },
    ],
    considerations: [
      { title: "Sandwich vs spray", text: "Sandwich systems give a sealed, competition-grade wear layer; spray-coat systems are economical for school and training tracks." },
      { title: "Granule grading", text: "Graded SBR base and virgin EPDM top granules control porosity, grip and colour fastness." },
      { title: "Machine paving", text: "Our 1K binder is formulated for paver laying, giving consistent thickness across every lane." },
    ],
  },
  {
    slug: "indoor",
    name: "Indoor Halls — Badminton & Volleyball",
    short: "Indoor Halls",
    photo: "indoor",
    tagline: "Seamless, matte, area-elastic indoor floors.",
    intro:
      "Badminton, volleyball, futsal and multi-purpose halls need low glare, controlled grip and shock absorption. Our 7 + 2 mm PU system delivers all three in one seamless, easy-to-clean floor.",
    systemIds: ["indoor-7-2"],
    productSlugs: ["sosico-pu-prime", "sosico-shockpad", "sosico-level-2k", "sosico-matte-coat-2k", "sosico-pu-line"],
    standards: ["EN 14904", "BWF surface guidance", "EN 13745 specular reflection"],
    facts: [
      { label: "Badminton court", value: "13.40 × 6.10 m" },
      { label: "Volleyball court", value: "18 × 9 m" },
      { label: "Build-up", value: "≈ 9.3 mm seamless PU" },
      { label: "Specular reflection", value: "≤ 30 % at 85°" },
    ],
    considerations: [
      { title: "Anti-glare finish", text: "The aliphatic matte coat keeps reflections low for players and broadcast cameras." },
      { title: "Multi-sport lining", text: "Different line colours per sport keep multi-court halls readable." },
      { title: "Hygiene & cleaning", text: "Seamless PU has no joints to trap dirt — ideal for schools, clubs and public sports halls." },
    ],
  },
  {
    slug: "playgrounds",
    name: "Playgrounds & Multi-Use Areas",
    short: "Playgrounds",
    photo: "playground",
    tagline: "Soft, colourful, safe rubber surfacing.",
    intro:
      "EPDM and SBR granules bound with SOSICO PU binder create seamless, porous safety surfaces for playgrounds, jogging paths, gym zones and pool surrounds — in any colour pattern you design.",
    systemIds: [],
    productSlugs: ["sosico-bind-1k", "sosico-sbr", "sosico-epdm-virgin", "sosico-shockpad"],
    standards: ["EN 1177 (impact attenuation)", "EN 14877"],
    facts: [
      { label: "Typical thickness", value: "15 – 100 mm by fall height" },
      { label: "Construction", value: "SBR base + EPDM wear layer" },
      { label: "Finish", value: "Seamless, porous, slip-resistant" },
      { label: "Colours", value: "Mix multiple EPDM shades & patterns" },
    ],
    considerations: [
      { title: "Match the fall height", text: "Base thickness is chosen from the critical fall height of the play equipment." },
      { title: "Design freedom", text: "Hand-trowelled EPDM allows logos, games and graphic patterns in the surface." },
      { title: "Drainage", text: "Porous construction drains rainwater quickly when laid on a free-draining base." },
    ],
  },
];

export const sportBySlug = (slug: string) => sports.find((s) => s.slug === slug);
