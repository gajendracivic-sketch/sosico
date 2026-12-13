/**
 * Single source of truth for corporate details.
 * Verify every value here before going live (contact details, certificates, plant data).
 */
export const company = {
  legalName: "SOSICO INDIA PVT. LTD.",
  shortName: "SOSICO",
  tagline: "Engineered sports surface chemistry, from Jaipur to the world.",
  city: "Jaipur",
  state: "Rajasthan",
  country: "India",
  addressLines: ["Jaipur, Rajasthan", "India"],
  email: "export@sosicoindia.com",
  salesEmail: "sales@sosicoindia.com",
  website: "https://sosicoindia.com",
  exportRegions: ["India", "GCC & Middle East", "East Africa", "SAARC", "South-East Asia", "Europe"],
  standards: [
    { code: "ITF", label: "ITF Court Pace Classification", detail: "CPR categories 1 – 5" },
    { code: "World Athletics", label: "Track & Runway Specification", detail: "13 mm nominal, FR 35 – 50 %" },
    { code: "FIBA", label: "Indoor Basketball Floors", detail: "EN 14904 performance" },
    { code: "BWF", label: "Badminton Court Surfaces", detail: "Matte, low-reflectance PU" },
    { code: "EN 14877", label: "Outdoor Synthetic Surfaces", detail: "Tensile, elongation, FR" },
    { code: "EN 14904", label: "Indoor Multi-Sport Floors", detail: "FR ≥ 25 %, VD ≤ 5 mm" },
    { code: "ISO 9001", label: "Quality Management", detail: "Batch-traceable QC" },
    { code: "ISO 14001", label: "Environmental Management", detail: "Low-VOC formulation" },
  ],
} as const;

export const nav = {
  divisions: [
    {
      code: "A",
      title: "Division A — Acrylic Systems",
      short: "Acrylics",
      href: "/products/acrylic-systems",
      blurb: "100 % acrylic emulsion primers, fillers, cushion and colour coats for tennis, pickleball and multi-sport courts.",
    },
    {
      code: "B",
      title: "Division B — Polyurethane Systems",
      short: "Polyurethanes",
      href: "/products/polyurethane-systems",
      blurb: "1K / 2K MDI polyurethane binders, self-levelling resins and Full-PUR casting systems for tracks and indoor arenas.",
    },
    {
      code: "C",
      title: "Division C — Rubber Granules & Rolls",
      short: "Rubber Granules",
      href: "/products/rubber-granules-rolls",
      blurb: "Graded SBR, 20 %+ polymer virgin EPDM and prefabricated rubber-PU shock pads.",
    },
  ],
};
