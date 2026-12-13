import { estimate } from "./estimator";
import { getSystem } from "./systems";
import { company } from "./company";

export type TenderOptions = {
  systemId: string;
  area: number;
  courts: number;
  colour: string;
  pace: number; // ITF category, acrylic only
  substrate: "concrete" | "asphalt";
};

const clauses: Record<string, string[]> = {
  "acrylic-8": [
    "The cushioned acrylic surfacing system shall be a factory-formulated, water-based 100 % acrylic system of not less than eight (8) coats, total dry thickness not less than 2.7 mm, supplied by a single manufacturer.",
    "Cushion coats shall contain graded SBR/EPDM rubber granules of 0.5 – 1.0 mm (coarse) and 0.2 – 0.5 mm (fine) in an acrylic latex binder.",
    "The finished surface shall achieve Force Reduction ≥ 15 % when tested to EN 14808 and Ball Rebound ≥ 85 % to EN 12235.",
    "Wet skid resistance shall be 55 – 80 British Pendulum Number (BPN) to EN 13036-4 (4S rubber slider).",
  ],
  "acrylic-5": [
    "The acrylic hard-court surfacing system shall be a factory-formulated, water-based 100 % acrylic system of not less than five (5) coats, total dry thickness not less than 1.0 mm.",
    "Acrylic resurfacer shall have solids content ≥ 60 % by weight (ASTM D2369) and shall be site-mixed with 60/80 mesh silica sand.",
    "Basketball ball rebound shall be ≥ 93 % to EN 12235. Wet skid resistance 60 – 90 BPN to EN 13036-4.",
    "Colour coat shall show colour change ΔE < 3 after 1,000 hours QUV-A exposure to ASTM G154.",
  ],
  "track-13": [
    "The synthetic running track shall be an in-situ polyurethane sandwich system of 13 mm nominal thickness, with no point less than 10 mm, conforming to the World Athletics Track and Runway Synthetic Surface Testing Specifications.",
    "The base mat shall consist of 1 – 4 mm SBR granules bound with 18 – 20 % (by weight) one-component MDI moisture-curing polyurethane binder, machine-laid with a laser-controlled paver to 10 mm.",
    "The base mat shall be pore-sealed with a thixotropic 2K PU sealer, followed by a 100 % solids self-levelling PU wear layer of 2.5 mm broadcast to refusal with 1 – 3.5 mm virgin EPDM granules (≥ 20 % EPDM polymer).",
    "Finished track: Force Reduction 35 – 50 %, Vertical Deformation 0.6 – 2.5 mm, Tensile Strength ≥ 0.5 MPa, Elongation at Break ≥ 40 %, wet friction ≥ 0.5 (EN 13036-4).",
  ],
  "indoor-7-2": [
    "The indoor sports floor shall be a seamless area-elastic polyurethane system of approx. 9 mm total thickness comprising a 7 mm prefabricated rubber-PU shock pad and a 2 mm self-levelling 2K polyurethane wear layer.",
    "The PU wear layer shall have Shore A hardness 55 – 65 (ISO 868), tensile strength ≥ 2.0 MPa (ISO 37) and be top-coated with an aliphatic, matte 2K PU coat of gloss < 10 GU at 60°.",
    "The finished floor shall comply with EN 14904: Force Reduction ≥ 25 %, Vertical Deformation ≤ 5 mm, Ball Rebound ≥ 90 %, Specular Reflection ≤ 30 % at 85°, Slip resistance 80 – 110.",
    "Line markings for basketball (FIBA) and badminton (BWF) shall be applied with a flexible 2K polyurethane line enamel.",
  ],
};

export function substrateClauses(sub: "concrete" | "asphalt") {
  return sub === "concrete"
    ? [
        "Sub-base: M25 grade concrete, min. 100 mm thick over compacted WMM/GSB, cast in alternate bays with saw-cut joints, cured for not less than 28 days.",
        "Surface finish: light broom finish; laitance removed by mechanical means. Moisture content ≤ 4 % (CM method) / RH ≤ 75 % (ASTM F2170).",
        "Slope: single-plane cross-fall of 1:100 (max. 1 %) for drainage. Planarity: no deviation > 6 mm under a 3 m straight-edge.",
      ]
    : [
        "Sub-base: 50 mm DBM + 25 mm bituminous concrete over compacted WMM, laid with a sensor paver and cured for not less than 14 days before coating.",
        "Surface shall be free of oil, loose aggregate and ponding. Any birdbath retaining water deeper than 1.6 mm after 1 hour shall be corrected with acrylic patch binder.",
        "Slope: single-plane cross-fall of 1:100 (max. 1 %). Planarity: no deviation > 6 mm under a 3 m straight-edge.",
      ];
}

export function buildTender(o: TenderOptions) {
  const s = getSystem(o.systemId);
  const totalArea = o.area * o.courts;
  const rows = estimate(o.systemId, totalArea, 5);
  const isAcrylic = o.systemId.startsWith("acrylic");
  const items = [
    ...substrateClauses(o.substrate).map((c, i) => `1.${i + 1}  ${c}`),
    ...clauses[o.systemId].map((c, i) => `2.${i + 1}  ${c}`),
  ];
  if (isAcrylic) items.push(`2.${clauses[o.systemId].length + 1}  Playing surface colour: ${o.colour}. Court pace shall be ITF Category ${o.pace} as classified to ITF CS 01/02.`);
  else items.push(`2.${clauses[o.systemId].length + 1}  Surface colour: ${o.colour}.`);

  const layers = s.layers
    .filter((l) => l.sku)
    .map((l, i) => `      (${String.fromCharCode(97 + i)}) ${l.name.replace(/^Layer \d+ — /, "")}: ${l.sku}, ${l.thickness}, ${l.consumption} [${l.standard}]`);

  const text = `TECHNICAL SPECIFICATION — ${s.name.toUpperCase()}
Sports: ${s.sports} · Area: ${totalArea.toLocaleString("en-IN")} m² (${o.courts} × ${o.area} m²)
Reference system: ${company.legalName}, ${company.city}, ${company.country} — or approved equivalent meeting all performance values below.
${"─".repeat(72)}

1. SUBSTRATE
${items.filter((x) => x.startsWith("1.")).join("\n")}

2. SURFACING SYSTEM
${items.filter((x) => x.startsWith("2.")).join("\n")}

3. LAYER SCHEDULE (bottom to top)
${layers.join("\n")}

4. PERFORMANCE REQUIREMENTS
${s.performance.map((p) => `   • ${p.label}: ${p.value} (${p.method})`).join("\n")}

5. QUALITY ASSURANCE
   • Contractor shall submit manufacturer's TDS, SDS, batch QC certificates and a sample of the finished surface prior to commencement.
   • Material shall be delivered in sealed, labelled original containers bearing batch number and date of manufacture.
   • Application shall not proceed below 10 °C, above 50 °C surface temperature, or when rain is expected within 24 hours.
   • Wet-film thickness shall be verified with a WFT comb gauge; consumption shall be reconciled against empty containers.

6. TESTING & ACCEPTANCE
   • Independent in-situ testing of the performance values in clause 4 at the contractor's cost, at a minimum of 3 locations per court/area.
   • Planarity check with 3 m straight-edge; flood test for ponding.

7. ESTIMATED MATERIAL QUANTITIES (incl. 5 % wastage)
${rows.map((r) => `   • ${r.product.padEnd(22)} ${r.label.padEnd(40)} ${r.kg ? Math.round(r.kg).toLocaleString("en-IN") + " kg" : ""} — ${r.packs}`).join("\n")}
`;

  const boq = [
    ["Item", "Description", "Unit", "Quantity"],
    ["1", `Surface preparation of ${o.substrate} sub-base incl. cleaning, laitance removal and birdbath correction`, "m²", String(totalArea)],
    ["2", `Supply and application of ${s.name} (${s.totalThickness}) as per specification clause 2 & 3`, "m²", String(totalArea)],
    ...(s.layers.some((l) => l.viz === "line") ? [["3", `Line marking with ${s.layers.find((l) => l.viz === "line")?.sku} as per governing body rules`, "court/lot", String(o.courts)]] : []),
    ["4", "Independent performance testing per clause 6", "lot", "1"],
  ];
  return { text, boq };
}
