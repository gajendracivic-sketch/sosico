import type { Product } from "./products";
import { company } from "./company";
import { systems, type CourtSystem } from "./systems";

export function tdsText(p: Product) {
  const positions = p.layerRefs
    .map((r) => {
      const s = systems.find((x) => x.id === r.systemId);
      const l = s?.layers.find((x) => x.id === r.layerId);
      return s && l ? `  • ${s.name}: ${l.name} — ${l.thickness}, ${l.consumption}` : null;
    })
    .filter(Boolean)
    .join("\n");
  return `${company.legalName}
TECHNICAL DATA SHEET (SUMMARY)
${"=".repeat(60)}
Product      : ${p.name}
Code         : ${p.sku}
Description  : ${p.category}
Chemistry    : ${p.chemistry}

${p.summary}

PHYSICAL PROPERTIES (typical)
  Solids        : ${p.solids}
  Viscosity     : ${p.viscosity}
${p.specs.map((s) => `  ${s.label.padEnd(14)}: ${s.value}`).join("\n")}

APPLICATION
  Mix ratio     : ${p.mixRatio}
  Coverage      : ${p.coverage}
  Method        : ${p.application}
  Cure          : ${p.cure}

PACKAGING
  ${p.packaging}

REFERENCE STANDARDS
  ${p.standards.join(" · ")}

POSITION IN SOSICO SYSTEMS
${positions || "  Stand-alone / ancillary product"}

STORAGE & HANDLING
  ${p.division === "C" ? "Store dry, under cover, away from direct sunlight. Shelf life unlimited when kept dry." : p.division === "B" ? "Store sealed in original containers at 5 – 35 °C, protected from moisture. Shelf life 6 months unopened. Contains isocyanates — use gloves, goggles and respiratory protection where sprayed." : "Store at 5 – 40 °C. PROTECT FROM FROST. Shelf life 12 months unopened. Water-based, non-flammable."}

Values are typical laboratory results at 25 °C, 50 % RH and do not constitute a specification.
Contact ${company.email} for the full controlled TDS and SDS (GHS / 16-section format).
`;
}

export function downloadText(filename: string, text: string, mime = "text/plain") {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Generates an AutoCAD-compatible ASCII DXF (R12) of a system cross-section. Units: mm, drawn at 10:1 vertical exaggeration for thin layers. */
export function systemDxf(s: CourtSystem) {
  const lines: string[] = ["0", "SECTION", "2", "ENTITIES"];
  const width = 1000;
  let y = 0;
  const layers = s.layers.filter((l) => l.viz !== "line");
  const realH = (l: (typeof layers)[number], i: number) => {
    if (i === 0) return 150; // sub-base drawn at true 150 mm
    const m = l.thickness.match(/([\d.]+)\s*mm/);
    return m ? parseFloat(m[1]) * 10 : 2; // ×10 exaggeration
  };
  const add = (...pairs: (string | number)[]) => lines.push(...pairs.map(String));
  layers.forEach((l, i) => {
    const h = realH(l, i);
    const lname = (l.sku ?? "SUBBASE").replace(/[^A-Z0-9]/gi, "_").toUpperCase().slice(0, 30);
    const pts = [
      [0, y],
      [width, y],
      [width, y + h],
      [0, y + h],
    ];
    add("0", "POLYLINE", "8", lname, "66", 1, "70", 1);
    pts.forEach(([px, py]) => add("0", "VERTEX", "8", lname, "10", px, "20", py, "30", 0));
    add("0", "SEQEND", "8", lname);
    add("0", "LINE", "8", "LEADERS", "10", width, "20", y + h / 2, "30", 0, "11", width + 120, "21", y + h / 2 + 20 * i, "31", 0);
    add("0", "TEXT", "8", "LABELS", "10", width + 130, "20", y + h / 2 + 20 * i, "30", 0, "40", 8, "1", `${l.name} | ${l.sku ?? "Civil"} | ${l.thickness} | ${l.consumption}`.replace(/[^\x20-\x7E]/g, ""));
    y += h;
  });
  add("0", "TEXT", "8", "TITLE", "10", 0, "20", y + 40, "30", 0, "40", 14, "1", `SOSICO INDIA - ${s.name} - total ${s.totalThickness}`.replace(/[^\x20-\x7E]/g, ""));
  add("0", "TEXT", "8", "TITLE", "10", 0, "20", y + 20, "30", 0, "40", 7, "1", "Coating layers drawn at 10x vertical exaggeration. Sub-base at true scale (150 mm).");
  add("0", "ENDSEC", "0", "EOF");
  return lines.join("\n");
}
