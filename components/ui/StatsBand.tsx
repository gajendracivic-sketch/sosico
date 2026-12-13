import Counter from "./Counter";
import Reveal from "./Reveal";

const stats = [
  { to: 100, suffix: " %", label: "Pure acrylic binder in Division A", mono: "ASTM D2369" },
  { to: 800, suffix: "+", label: "Custom RAL & court shades", mono: "ΔE < 1.0 batch match" },
  { to: 13, suffix: " mm", label: "World Athletics track build-up", mono: "FR 35 – 50 %" },
  { to: 0, suffix: "", label: "Lead / chrome heavy-metal pigments", mono: "EN 71-3 compliant" },
];

export default function StatsBand({ dark = true }: { dark?: boolean }) {
  return (
    <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl lg:grid-cols-4 ${dark ? "bg-white/10" : "bg-line"}`}>
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className={`p-6 sm:p-8 ${dark ? "bg-navy" : "bg-white"}`}>
          <div className={`font-heading text-4xl font-extrabold sm:text-5xl ${dark ? "text-white" : "text-navy"}`}>
            {s.to === 0 ? "Zero" : <Counter to={s.to} suffix={s.suffix} />}
          </div>
          <p className={`mt-2 text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>{s.label}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-terra">{s.mono}</p>
        </Reveal>
      ))}
    </div>
  );
}
