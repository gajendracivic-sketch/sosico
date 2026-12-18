import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { company } from "@/lib/company";

export default function ContactBand() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Photo name="athletics" className="absolute inset-0" imgClassName="opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow text-leaf">Start your project</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">Planning a court, a track or a sports hall?</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Share the sport, area and location. Our team replies with the right system, quantities, pricing and delivery options.
          </p>
          <Link href="/about#inquiry" className="mt-8 inline-flex items-center gap-2 rounded-full bg-terra px-7 py-3.5 font-semibold shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
            Request a quotation <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="grid gap-3">
          <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur transition hover:border-leaf hover:bg-white/10">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#25d366] text-white"><MessageCircle size={22} /></span>
            <span><span className="block text-xs uppercase tracking-wider text-slate-400">WhatsApp</span><span className="font-heading text-lg font-bold">{company.whatsapp}</span></span>
          </a>
          <a href={company.phoneHref} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur transition hover:border-leaf hover:bg-white/10">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-terra text-white"><Phone size={20} /></span>
            <span><span className="block text-xs uppercase tracking-wider text-slate-400">Call us</span><span className="font-heading text-lg font-bold">{company.phone}</span></span>
          </a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur transition hover:border-leaf hover:bg-white/10">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-court text-white"><Mail size={20} /></span>
            <span><span className="block text-xs uppercase tracking-wider text-slate-400">Email</span><span className="font-heading text-lg font-bold">{company.email}</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
