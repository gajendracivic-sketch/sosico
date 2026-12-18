import type { Product } from "@/lib/products";

/** Vector studio render of SOSICO packaging: HDPE drum, PU kit, woven bag or roll. */
export default function DrumRender({ product, className = "" }: { product: Product; className?: string }) {
  const accent = product.division === "A" ? "#1c3d8f" : product.division === "B" ? "#4f8b2c" : "#0b132b";
  const id = product.slug;
  if (product.packType === "bag") {
    return (
      <svg viewBox="0 0 160 200" className={className} aria-label={`${product.name} 25 kg woven bag`}>
        <defs>
          <linearGradient id={`bag-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#e5e7eb" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d1d5db" />
          </linearGradient>
          <pattern id={`weave-${id}`} width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 2h4M2 0v4" stroke="#000" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <ellipse cx="80" cy="188" rx="62" ry="8" fill="#000" opacity="0.18" />
        <path d="M28 30 Q80 14 132 30 L140 176 Q80 192 20 176 Z" fill={`url(#bag-${id})`} />
        <path d="M28 30 Q80 14 132 30 L140 176 Q80 192 20 176 Z" fill={`url(#weave-${id})`} />
        <rect x="34" y="62" width="92" height="74" rx="4" fill={accent} />
        <text x="80" y="82" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800" fontFamily="var(--font-jakarta)">SOSICO INDIA</text>
        <text x="80" y="100" textAnchor="middle" fill="#fff" fontSize={product.name.length > 16 ? 8.5 : 10} fontWeight="700" fontFamily="var(--font-jakarta)">{product.name.replace("™", "")}</text>
        <text x="80" y="116" textAnchor="middle" fill="#fff" opacity="0.8" fontSize="7" fontFamily="var(--font-jetbrains)">{product.sku} · NET 25 kg</text>
        <rect x="34" y="126" width="92" height="10" fill="#4f8b2c" />
        <text x="80" y="156" textAnchor="middle" fill="#64748b" fontSize="6.5" fontFamily="var(--font-jetbrains)">MADE IN JAIPUR · INDIA</text>
      </svg>
    );
  }
  if (product.packType === "roll") {
    return (
      <svg viewBox="0 0 200 160" className={className} aria-label={`${product.name} rubber roll`}>
        <ellipse cx="100" cy="148" rx="80" ry="8" fill="#000" opacity="0.2" />
        <rect x="40" y="40" width="130" height="100" rx="4" fill="#26282c" />
        <ellipse cx="40" cy="90" rx="22" ry="50" fill="#1a1b1f" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse key={i} cx="40" cy="90" rx={20 - i * 2.8} ry={48 - i * 6.8} fill="none" stroke="#3a3c42" strokeWidth="1.4" />
        ))}
        <rect x="80" y="70" width="80" height="40" rx="3" fill={accent} />
        <text x="120" y="88" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jakarta)">SOSICO-ShockPad</text>
        <text x="120" y="101" textAnchor="middle" fill="#fff" opacity="0.8" fontSize="6.5" fontFamily="var(--font-jetbrains)">4–10 mm · 1.25 m</text>
      </svg>
    );
  }
  const isKit = product.mixRatio.includes(":") && product.division === "B" && product.mixRatio.includes("A");
  return (
    <svg viewBox="0 0 180 200" className={className} aria-label={`${product.name} drum`}>
      <defs>
        <linearGradient id={`drum-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor={product.division === "A" ? "#dbe3ee" : "#1e293b"} />
          <stop offset="0.35" stopColor={product.division === "A" ? "#ffffff" : "#334155"} />
          <stop offset="1" stopColor={product.division === "A" ? "#c3ccd9" : "#0f172a"} />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="190" rx="66" ry="8" fill="#000" opacity="0.2" />
      <rect x="30" y="26" width="120" height="160" rx="10" fill={`url(#drum-${id})`} />
      <ellipse cx="90" cy="26" rx="60" ry="10" fill={product.division === "A" ? "#e9eef5" : "#475569"} />
      <rect x="108" y="18" width="14" height="8" rx="2" fill={accent} />
      {[64, 148].map((y) => (
        <path key={y} d={`M30 ${y} Q90 ${y + 8} 150 ${y}`} stroke="#000" strokeOpacity="0.12" strokeWidth="3" fill="none" />
      ))}
      <rect x="40" y="76" width="100" height="62" rx="3" fill={accent} />
      <text x="90" y="93" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800" fontFamily="var(--font-jakarta)" letterSpacing="1">SOSICO INDIA</text>
      <text x="90" y="110" textAnchor="middle" fill="#fff" fontSize={product.name.length > 20 ? 7.2 : product.name.length > 16 ? 8.2 : 10} fontWeight="700" fontFamily="var(--font-jakarta)">{product.name.replace("™", "")}</text>
      <text x="90" y="125" textAnchor="middle" fill="#fff" opacity="0.8" fontSize="6.5" fontFamily="var(--font-jetbrains)">{product.sku}{isKit ? " · PART A" : ""}</text>
      <rect x="40" y="132" width="100" height="6" fill={product.division === "B" ? "#0b132b" : "#4f8b2c"} />
    </svg>
  );
}
