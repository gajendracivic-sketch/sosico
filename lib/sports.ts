import type { MediaKey } from "./media";
import type { Faq } from "./seo";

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
  /** Search-targeted <title> (template adds the brand) and meta description */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: Faq[];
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
    seoTitle: "Tennis Court Flooring & Acrylic Coating Manufacturer in India & Dubai",
    seoDescription: "Cushioned and hard acrylic tennis court systems made in India by SOSICO \u2014 ITF pace-rated colour coats, resurfacing and line paint for new and old tennis courts across India, Dubai and the UAE.",
    keywords: ["tennis court flooring", "tennis court construction India", "tennis court resurfacing", "acrylic tennis court coating", "cushioned tennis court", "tennis court Dubai", "tennis court paint manufacturer"],
    faqs: [
      { q: "What is the best flooring for an outdoor tennis court?", a: "For most outdoor courts in India and the UAE, a multi-layer acrylic system on a cured concrete or asphalt base is preferred. It is UV-stable, drains well when built to a 1:100 slope, and can be tuned to an ITF pace category. Cushioned acrylic adds rubber-filled layers for player comfort." },
      { q: "How many layers does an acrylic tennis court have?", a: "A hard acrylic court typically uses a primer, resurfacer and two colour coats plus line paint. SOSICO's cushioned system uses eight layers: primer, resurfacer, three coarse and two fine cushion coats, and a textured colour coat." },
      { q: "Can an old tennis court be resurfaced instead of rebuilt?", a: "Yes, if the base is structurally sound. Cracks and low spots are repaired, a resurfacer restores texture, and new colour coats and lines are applied. Our free Court Health Check helps judge which option fits." },
      { q: "Do you supply tennis court materials in Dubai and the UAE?", a: "Yes. SOSICO manufactures in Rajasthan, India and ships container loads to Dubai and the wider UAE, with technical data sheets and application guidance for contractors." },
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
    seoTitle: "Pickleball Court Flooring Manufacturer & Supplier in India & Dubai",
    seoDescription: "Build or convert pickleball courts with SOSICO acrylic surfacing \u2014 made in India, supplied across India, Dubai and the UAE. Court sizes, colours, line marking and complete material quantities.",
    keywords: ["pickleball court", "pickleball court construction", "pickleball court flooring", "pickleball court India", "pickleball court Dubai", "pickleball court surface", "pickleball court paint", "pickleball court manufacturer"],
    faqs: [
      { q: "What is the size of a pickleball court?", a: "The playing court is 13.41 \u00d7 6.10 m (44 \u00d7 20 ft). A total surfaced area of about 18.29 \u00d7 9.14 m (60 \u00d7 30 ft) is recommended to allow run-off around the court." },
      { q: "What surface is used for outdoor pickleball courts?", a: "Outdoor pickleball courts are usually built with a textured acrylic coating system over concrete or asphalt \u2014 the same family of surfaces used for hard tennis courts. It gives consistent ball bounce and good grip." },
      { q: "Can a tennis court be converted into pickleball courts?", a: "Yes. Pickleball lines can be added to an existing tennis court in a contrasting colour, or the area can be resurfaced and re-lined for dedicated pickleball courts \u2014 up to four on one tennis court footprint." },
      { q: "Do you provide pickleball court materials in Dubai?", a: "Yes. SOSICO supplies pickleball court coatings and line paints to contractors and facility owners in Dubai and across the UAE, as well as throughout India." },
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
    seoTitle: "Basketball Court Flooring Manufacturer in India & Dubai \u2014 Outdoor & Indoor",
    seoDescription: "Outdoor acrylic and indoor PU basketball court flooring made in India by SOSICO. FIBA court dimensions, colour schemes and complete systems for schools, clubs and arenas across India, Dubai and the UAE.",
    keywords: ["basketball court flooring", "outdoor basketball court construction", "basketball court India", "basketball court Dubai", "indoor basketball court flooring", "basketball court paint", "basketball court synthetic flooring"],
    faqs: [
      { q: "What flooring is best for an outdoor basketball court?", a: "A hard-wearing acrylic system with UV-stable colour coats over a concrete base is the most common choice. It resists abrasion from heavy play and can be finished in any colour scheme." },
      { q: "What is the standard size of a basketball court?", a: "A FIBA basketball court measures 28 \u00d7 15 m, with additional run-off space around it recommended." },
      { q: "What is used for indoor basketball court flooring?", a: "Indoor courts use area-elastic floors such as seamless polyurethane systems over a shock pad, designed to EN 14904 for shock absorption and ball rebound." },
      { q: "Do you supply basketball court flooring in the UAE?", a: "Yes. SOSICO ships acrylic and PU basketball court systems from India to Dubai and the rest of the UAE." },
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
    seoTitle: "Synthetic Running Track Manufacturer in India & Dubai \u2014 PU Athletic Track",
    seoDescription: "Polyurethane synthetic running track systems made in India: PU binders, SBR and EPDM granules, sandwich and spray-coat tracks for schools, universities and stadiums in India, Dubai and the UAE.",
    keywords: ["synthetic running track", "athletic track manufacturer", "PU running track India", "running track flooring", "sandwich running track", "EPDM running track", "athletic track Dubai", "synthetic track construction"],
    faqs: [
      { q: "What is a synthetic running track made of?", a: "Most synthetic tracks combine a rubber base mat (SBR granules bound with polyurethane binder) with a polyurethane wear layer, often broadcast with EPDM granules for grip and colour." },
      { q: "What is the difference between sandwich and spray-coat tracks?", a: "A spray-coat track sprays a PU and EPDM texture over a porous rubber mat \u2014 economical for schools. A sandwich track seals the mat and adds a solid self-levelling PU layer, giving a more durable, competition-grade surface." },
      { q: "How thick is a standard running track?", a: "Competition tracks are typically built around 13 mm nominal thickness, with a minimum of about 10 mm at any point." },
      { q: "Do you supply running track materials in Dubai?", a: "Yes. SOSICO exports PU binders, granules and track systems from India to the UAE and other GCC countries." },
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
    seoTitle: "Indoor Sports Flooring Manufacturer in India & Dubai \u2014 Badminton, Volleyball, PU",
    seoDescription: "Seamless indoor PU sports flooring for badminton, volleyball, futsal and multi-purpose halls \u2014 made in India by SOSICO and supplied across India, Dubai and the UAE.",
    keywords: ["indoor sports flooring", "badminton court flooring", "PU sports flooring", "volleyball court flooring", "indoor court flooring India", "sports hall flooring Dubai", "synthetic badminton court"],
    faqs: [
      { q: "Which flooring is best for an indoor badminton court?", a: "Badminton needs a matte, low-glare surface with controlled grip and shock absorption. Seamless PU systems over a rubber shock pad are widely used for halls and academies." },
      { q: "Is PU flooring better than wooden flooring for sports halls?", a: "Seamless PU is hygienic, has no joints, resists moisture and is easier to maintain, while still giving area-elastic shock absorption. The choice depends on budget, use and climate." },
      { q: "What is the size of a badminton court?", a: "A doubles badminton court is 13.40 \u00d7 6.10 m. A volleyball court is 18 \u00d7 9 m." },
      { q: "Do you supply indoor sports flooring in the UAE?", a: "Yes. SOSICO supplies indoor PU sports floor systems to Dubai and across the UAE as well as throughout India." },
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
    seoTitle: "EPDM Rubber Flooring & Playground Surfacing Manufacturer in India & Dubai",
    seoDescription: "EPDM and SBR rubber flooring for playgrounds, jogging tracks, gyms and pool surrounds \u2014 granules and PU binder made in India by SOSICO, supplied across India, Dubai and the UAE.",
    keywords: ["EPDM rubber flooring", "playground rubber flooring", "EPDM flooring India", "playground flooring Dubai", "rubber granules supplier", "wet pour rubber flooring", "jogging track flooring"],
    faqs: [
      { q: "What is EPDM flooring?", a: "EPDM flooring is a seamless, porous safety surface made of coloured EPDM rubber granules bound with polyurethane binder, usually laid over an SBR rubber base. It is used in playgrounds, jogging paths and sports areas." },
      { q: "How thick should playground rubber flooring be?", a: "Thickness depends on the critical fall height of the play equipment and is chosen to meet impact-attenuation requirements such as EN 1177 \u2014 typically ranging from about 15 mm to 100 mm." },
      { q: "Is EPDM flooring suitable for hot climates like Dubai?", a: "Yes. UV-stable EPDM granules and a suitable PU binder are used in hot climates; lighter colours stay cooler in direct sun." },
      { q: "Do you supply EPDM granules and binder in the UAE?", a: "Yes. SOSICO supplies EPDM and SBR granules and PU binders to contractors in Dubai and across the UAE and India." },
    ],
  },
];

export const sportBySlug = (slug: string) => sports.find((s) => s.slug === slug);
