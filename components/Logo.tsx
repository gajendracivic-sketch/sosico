import Image from "next/image";

type Props = { dark?: boolean; className?: string };

/**
 * SOSICO Sports Flooring logo (public/sosico-logo.png, transparent PNG, brand navy + green).
 * `dark` = placed on a light background. On dark backgrounds the logo sits on a white plate
 * so the brand colours stay exactly as supplied.
 */
export default function Logo({ dark = false, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`inline-flex rounded-lg transition-colors ${dark ? "bg-transparent p-0" : "bg-white px-2.5 py-1 shadow-sm"}`}>
        <Image src="/sosico-logo.png" alt="SOSICO" width={793} height={235} priority className="h-10 w-auto max-w-none sm:h-12" />
      </span>
      <span className={`hidden font-mono text-[9px] leading-tight tracking-[0.25em] sm:block ${dark ? "text-navy/60" : "text-white/70"}`}>
        INDIA
        <br />
        PVT. LTD.
      </span>
    </span>
  );
}
