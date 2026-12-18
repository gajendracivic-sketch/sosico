import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import SportsGrid from "@/components/sports/SportsGrid";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/seo/FaqSection";
import { breadcrumbLd, serviceLd } from "@/lib/seo";
import { media } from "@/lib/media";
import { company } from "@/lib/company";
import { sports } from "@/lib/sports";
import type { Market } from "@/lib/markets";

export function marketMetadata(m: Market): Metadata {
  return {
    title: m.seoTitle,
    description: m.seoDescription,
    keywords: m.keywords,
    alternates: { canonical: m.path },
    openGraph: { title: m.seoTitle, description: m.seoDescription, url: m.path, images: [{ url: media[m.photo].src, alt: media[m.photo].alt }] },
  };
}

export default function MarketPage({ m }: { m: Market }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: m.seoTitle, path: m.path }]),
          serviceLd({ name: m.seoTitle, description: m.seoDescription, path: m.path, serviceType: "Sports flooring manufacturing and supply" }),
        ]}
      />
      <PageHero photo={m.photo} eyebrow={`Sports flooring · ${m.country}`} title={m.h1} intro={m.intro}>
        <div className="flex flex-wrap gap-3">
          <Link href="/about#inquiry" className="flex items-center gap-2 rounded-full bg-terra px-6 py-3 font-semibold text-white shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
            Get a quotation <ArrowUpRight size={18} />
          </Link>
          <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <a href={company.phoneHref} className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10">
            <Phone size={18} /> {company.phone}
          </a>
        </div>
      </PageHero>

      <section className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-7xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {m.supply.map((x) => (
            <div key={x.k} className="bg-white px-5 py-7 sm:px-8">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{x.k}</dt>
              <dd className="mt-2 font-heading font-bold text-navy">{x.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow={`Surfaces we supply in ${m.country}`} title="Choose your sport." />
          <ul className="mt-6 flex flex-wrap gap-2">
            {sports.map((s) => (
              <li key={s.slug}>
                <Link href={`/sports/${s.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy hover:border-court">
                  {s.short} flooring {m.slug === "uae" ? "in Dubai & UAE" : "in India"}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <SportsGrid />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Built for local conditions" title={`Engineered for ${m.slug === "uae" ? "Gulf" : "Indian"} climate.`} />
            <div className="mt-8 space-y-5">
              {m.climate.map((c) => (
                <div key={c.title} className="rounded-2xl border border-line bg-offwhite p-5">
                  <h3 className="font-heading font-bold text-navy">{c.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Areas we serve" title="Supplying projects across the region." />
            <div className="mt-8 space-y-6">
              {m.regions.map((r) => (
                <div key={r.name}>
                  <h3 className="flex items-center gap-2 font-heading font-bold text-navy"><MapPin size={16} className="text-terra" /> {r.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{r.places.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={m.faqs} bg="bg-offwhite" title={`Sports flooring in ${m.country} — FAQs`} />
    </>
  );
}
