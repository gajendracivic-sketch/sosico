import Link from "next/link";
import { Mail, MapPin, Globe2, Phone, MessageCircle, Building2 } from "lucide-react";
import Logo from "./Logo";
import { company, nav } from "@/lib/company";
import { systems } from "@/lib/systems";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="tech-grid-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{company.tagline} Manufacturer of acrylic court coatings, polyurethane track and indoor systems, and synthetic rubber granules.</p>
            <div className="mt-6 space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-terra" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">Factory</span>
                  {company.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Building2 size={16} className="mt-0.5 shrink-0 text-terra" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">Registered Office</span>
                  {company.registeredAddressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </p>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 hover:text-white"><Mail size={16} className="text-terra" /> {company.email}</a>
              <a href={company.phoneHref} className="flex items-center gap-2.5 hover:text-white"><Phone size={16} className="text-terra" /> {company.phone}</a>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white"><MessageCircle size={16} className="text-terra" /> WhatsApp {company.whatsapp}</a>
              <p className="flex items-start gap-2.5"><Globe2 size={16} className="mt-0.5 shrink-0 text-terra" /> Exporting to {company.exportRegions.join(" · ")}</p>
            </div>
          </div>

          <div>
            <p className="eyebrow text-white">Products</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.divisions.map((d) => (
                <li key={d.code}><Link href={d.href} className="hover:text-white"><span className="font-mono text-xs text-terra">{d.code} ·</span> {d.short}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white">Systems</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {systems.map((s) => (
                <li key={s.id}><Link href={`/systems#${s.id}`} className="hover:text-white">{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/sports" className="hover:text-white">Surfaces by Sport</Link></li>
              <li><Link href="/sports-flooring-india" className="hover:text-white">Sports Flooring in India</Link></li>
              <li><Link href="/sports-flooring-dubai" className="hover:text-white">Sports Flooring in Dubai & UAE</Link></li>
              <li><Link href="/visualiser" className="hover:text-white">Court Colour Visualiser</Link></li>
              <li><Link href="/innovation" className="hover:text-white">Innovation Lab</Link></li>
              <li><Link href="/innovation#health-check" className="hover:text-white">Court Health Check</Link></li>
              <li><Link href="/engineering" className="hover:text-white">Engineering & Tender Center</Link></li>
              <li><Link href="/engineering#library" className="hover:text-white">TDS / MSDS Library</Link></li>
              <li><Link href="/about" className="hover:text-white">Manufacturing & QC Lab</Link></li>
              <li><Link href="/about#oem" className="hover:text-white">OEM & Private Label</Link></li>
              <li><Link href="/about#inquiry" className="hover:text-white">Export Inquiry</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {company.standards.map((s) => (
            <span key={s.code} className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-slate-300">{s.code}</span>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>© {company.legalName} · {company.city}, {company.district}, {company.state}, {company.country}. All rights reserved.</p>
          <p className="font-mono">Technical values are typical laboratory results; refer to the current TDS before specification.</p>
        </div>
      </div>
    </footer>
  );
}
