"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Layers, FlaskConical, Calculator, FileText, Palette } from "lucide-react";
import Photo from "./ui/Photo";
import { sports } from "@/lib/sports";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav } from "@/lib/company";
import { productsByDivision } from "@/lib/products";
import { systems } from "@/lib/systems";

type MenuKey = "sports" | "products" | "systems" | "engineering" | null;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  const solid = scrolled || open !== null || mobile;
  const linkCls = `flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
    solid ? "text-carbon hover:bg-slate-100" : "text-white/90 hover:bg-white/10"
  }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setOpen(null)}>
      <div
        className={`transition-all duration-300 ${
          solid ? "border-b border-line bg-white/80 shadow-[0_8px_30px_-12px_rgba(11,19,43,0.18)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <Link href="/" aria-label="SOSICO India home">
            <Logo dark={solid} />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            <button className={linkCls} onMouseEnter={() => setOpen("sports")} onClick={() => setOpen(open === "sports" ? null : "sports")} aria-expanded={open === "sports"}>
              Sports <ChevronDown size={15} className={`transition-transform ${open === "sports" ? "rotate-180" : ""}`} />
            </button>
            <button className={linkCls} onMouseEnter={() => setOpen("products")} onClick={() => setOpen(open === "products" ? null : "products")} aria-expanded={open === "products"}>
              Products <ChevronDown size={15} className={`transition-transform ${open === "products" ? "rotate-180" : ""}`} />
            </button>
            <button className={linkCls} onMouseEnter={() => setOpen("systems")} onClick={() => setOpen(open === "systems" ? null : "systems")} aria-expanded={open === "systems"}>
              Layer Systems <ChevronDown size={15} className={`transition-transform ${open === "systems" ? "rotate-180" : ""}`} />
            </button>
            <button className={linkCls} onMouseEnter={() => setOpen("engineering")} onClick={() => setOpen(open === "engineering" ? null : "engineering")} aria-expanded={open === "engineering"}>
              Engineering <ChevronDown size={15} className={`transition-transform ${open === "engineering" ? "rotate-180" : ""}`} />
            </button>
            <Link href="/visualiser" className={linkCls} onMouseEnter={() => setOpen(null)}>
              Visualiser
            </Link>
            <Link href="/innovation" className={linkCls} onMouseEnter={() => setOpen(null)}>
              Innovation
            </Link>
            <Link href="/about" className={linkCls} onMouseEnter={() => setOpen(null)}>
              About
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/about#inquiry"
              className="hidden items-center gap-1.5 rounded-full bg-terra px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-terra/25 transition hover:bg-terra-dark sm:flex"
            >
              Get a Quote <ArrowUpRight size={16} />
            </Link>
            <button
              className={`rounded-full p-2 lg:hidden ${solid ? "text-carbon" : "text-white"}`}
              onClick={() => setMobile((m) => !m)}
              aria-label={mobile ? "Close menu" : "Open menu"}
            >
              {mobile ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              key={open}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden border-t border-line lg:block"
            >
              <div className="mx-auto max-w-7xl px-8 py-8">
                {open === "sports" && <SportsMenu />}
                {open === "products" && <ProductsMenu />}
                {open === "systems" && <SystemsMenu />}
                {open === "engineering" && <EngineeringMenu />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-white lg:hidden"
          >
            <div className="max-h-[calc(100vh-72px)] space-y-6 overflow-y-auto px-5 py-6">
              <div>
                <Link href="/sports" className="font-heading text-lg font-bold text-navy">Surfaces by sport</Link>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                  {sports.map((s) => (
                    <Link key={s.slug} href={`/sports/${s.slug}`} className="py-1 text-sm text-slate-600">{s.short}</Link>
                  ))}
                </div>
              </div>
              {nav.divisions.map((d) => (
                <div key={d.code}>
                  <Link href={d.href} className="font-heading text-lg font-bold text-navy">
                    <span className="mr-2 font-mono text-xs text-terra">DIV {d.code}</span>
                    {d.short}
                  </Link>
                  <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                    {productsByDivision(d.code as "A" | "B" | "C").map((p) => (
                      <Link key={p.slug} href={`${d.href}#${p.slug}`} className="py-1 text-sm text-slate-600">
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="grid gap-1 border-t border-line pt-5 font-medium">
                <Link href="/visualiser" className="flex items-center gap-2 py-2"><Palette size={16} className="text-terra" /> Court Colour Visualiser</Link>
                <Link href="/innovation" className="py-2">Innovation Lab & Court Health Check</Link>
                <Link href="/systems" className="py-2">Interactive Layer Systems</Link>
                <Link href="/engineering" className="py-2">Engineering & Tender Center</Link>
                <Link href="/about" className="py-2">About & Global Exports</Link>
              </div>
              <Link href="/about#inquiry" className="flex items-center justify-center gap-2 rounded-full bg-terra py-3 font-semibold text-white">
                Get a Quote <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SportsMenu() {
  return (
    <div className="grid grid-cols-[1fr_260px] gap-8">
      <div className="grid grid-cols-3 gap-4">
        {sports.map((s) => (
          <Link key={s.slug} href={`/sports/${s.slug}`} className="group flex items-center gap-4 rounded-2xl p-2 transition hover:bg-slate-50">
            <Photo name={s.photo} className="h-16 w-20 shrink-0 rounded-xl" sizes="80px" imgClassName="transition duration-500 group-hover:scale-110" />
            <span>
              <span className="block font-heading font-bold text-navy">{s.short}</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">{s.tagline}</span>
            </span>
          </Link>
        ))}
      </div>
      <Link href="/visualiser" className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-navy p-5 text-white">
        <Photo name="texture" className="absolute inset-0" sizes="260px" imgClassName="opacity-50 transition duration-500 group-hover:scale-105" />
        <span className="relative flex items-center gap-2 font-heading font-bold"><Palette size={18} className="text-leaf" /> Court Colour Visualiser</span>
        <span className="relative mt-1 text-xs text-slate-200">Design your court in SOSICO colours</span>
      </Link>
    </div>
  );
}

function ProductsMenu() {
  return (
    <div className="grid grid-cols-3 gap-8">
      {nav.divisions.map((d) => (
        <div key={d.code}>
          <Link href={d.href} className="group block rounded-xl p-3 -m-3 hover:bg-slate-50">
            <p className="font-mono text-[11px] tracking-[0.18em] text-terra">DIVISION {d.code}</p>
            <p className="mt-1 flex items-center gap-1 font-heading text-lg font-bold text-navy">
              {d.short} <ArrowUpRight size={16} className="opacity-0 transition group-hover:opacity-100" />
            </p>
            <p className="mt-1 text-sm leading-snug text-slate-500">{d.blurb}</p>
          </Link>
          <ul className="mt-5 space-y-0.5 border-t border-line pt-4">
            {productsByDivision(d.code as "A" | "B" | "C").map((p) => (
              <li key={p.slug}>
                <Link href={`${d.href}#${p.slug}`} className="flex items-baseline justify-between gap-3 rounded-lg px-2 py-1.5 text-sm text-carbon hover:bg-slate-50">
                  <span className="font-medium">{p.name}</span>
                  <span className="truncate text-right font-mono text-[11px] text-slate-400">{p.sku}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SystemsMenu() {
  return (
    <div className="grid grid-cols-4 gap-5">
      {systems.map((s) => (
        <Link key={s.id} href={`/systems#${s.id}`} className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-court hover:shadow-lg">
          <div className="mb-4 flex h-16 flex-col-reverse gap-[2px]">
            {s.layers.slice(0, 7).map((l) => (
              <div key={l.id} className="rounded-[2px]" style={{ background: l.color, height: `${Math.max(3, l.weight * 5)}px` }} />
            ))}
          </div>
          <p className="font-mono text-[11px] text-terra">{s.totalThickness}</p>
          <p className="mt-1 font-heading font-bold text-navy">{s.name}</p>
          <p className="mt-1 text-sm text-slate-500">{s.sports}</p>
        </Link>
      ))}
    </div>
  );
}

function EngineeringMenu() {
  const items = [
    { icon: FileText, title: "Tender BOQ & Specification Builder", text: "Copy-ready clauses for CPWD / PWD and international tenders.", href: "/engineering#boq" },
    { icon: Layers, title: "Technical Data Sheets & CAD", text: "TDS, MSDS summaries and DXF layer cross-sections.", href: "/engineering#library" },
    { icon: FlaskConical, title: "Substrate Inspection Checklist", text: "Slope 1:100, curing, RH and planarity checks.", href: "/engineering#substrate" },
    { icon: Calculator, title: "Coverage Estimator", text: "Drum and bag quantities by court area.", href: "/#estimator" },
  ];
  return (
    <div className="grid grid-cols-4 gap-5">
      {items.map((it) => (
        <Link key={it.title} href={it.href} className="group rounded-2xl p-4 transition hover:bg-slate-50">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-court/10 text-court transition group-hover:bg-court group-hover:text-white">
            <it.icon size={20} />
          </span>
          <p className="mt-4 font-heading font-bold text-navy">{it.title}</p>
          <p className="mt-1 text-sm text-slate-500">{it.text}</p>
        </Link>
      ))}
    </div>
  );
}
