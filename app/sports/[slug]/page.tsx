import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Palette } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { sports, sportBySlug } from "@/lib/sports";
import { systems } from "@/lib/systems";
import { products, divisionMeta } from "@/lib/products";
import { media } from "@/lib/media";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/seo/FaqSection";
import { breadcrumbLd, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return sports.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sports/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = sportBySlug(slug);
  if (!s) return {};
  const path = `/sports/${s.slug}`;
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    keywords: s.keywords,
    alternates: { canonical: path },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: path, images: [{ url: media[s.photo].src, alt: media[s.photo].alt }] },
  };
}

export default async function SportPage(props: PageProps<"/sports/[slug]">) {
  const { slug } = await props.params;
  const s = sportBySlug(slug);
  if (!s) notFound();

  const recSystems = systems.filter((x) => s.systemIds.includes(x.id));
  const recProducts = s.productSlugs.map((p) => products.find((x) => x.slug === p)).filter((x) => !!x);
  const others = sports.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Sports", path: "/sports" }, { name: s.name, path: `/sports/${s.slug}` }]),
          serviceLd({ name: s.seoTitle, description: s.seoDescription, path: `/sports/${s.slug}`, serviceType: `${s.name} flooring supply` }),
        ]}
      />
      <PageHero photo={s.photo} eyebrow={`${s.short} flooring manufacturer · India & Dubai`} title={s.name} intro={`${s.intro} Manufactured in Rajasthan and supplied across India, Dubai and the UAE.`}>
        <div className="flex flex-wrap gap-3">
          <Link href="/about#inquiry" className="flex items-center gap-2 rounded-full bg-terra px-6 py-3 font-semibold text-white shadow-xl shadow-terra/30 transition hover:bg-terra-dark">
            Get a {s.short.toLowerCase()} quotation <ArrowUpRight size={18} />
          </Link>
          {s.slug !== "athletics" && s.slug !== "playgrounds" && (
            <Link href={`/visualiser?sport=${s.slug === "indoor" ? "badminton" : s.slug}`} className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10">
              <Palette size={18} /> Design your court colours
            </Link>
          )}
        </div>
      </PageHero>

      <section className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line px-0 lg:grid-cols-4">
          {s.facts.map((f) => (
            <div key={f.label} className="bg-white px-5 py-7 sm:px-8">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{f.label}</dt>
              <dd className="mt-2 font-heading text-lg font-bold text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Design considerations" title={s.tagline} />
            <ul className="mt-8 space-y-6">
              {s.considerations.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.06}>
                  <li className="flex gap-4">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-terra" size={22} />
                    <div>
                      <p className="font-heading font-bold text-navy">{c.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {s.standards.map((st) => (
                <span key={st} className="rounded-full border border-line bg-white px-3 py-1 font-mono text-[11px] text-slate-600">{st}</span>
              ))}
            </div>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <Photo name="install" className="col-span-2 aspect-[16/9] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
            <Photo name={s.slug === "athletics" || s.slug === "playgrounds" ? "granules" : "texture"} className="aspect-square rounded-3xl" sizes="25vw" />
            <Photo name="lab" className="aspect-square rounded-3xl" sizes="25vw" />
          </Reveal>
        </div>
      </section>

      {recSystems.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Recommended build-ups" title="Engineered layer systems for this sport." />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {recSystems.map((sys) => (
                <Reveal key={sys.id}>
                  <Link href={`/systems#${sys.id}`} className="group flex h-full gap-6 rounded-3xl border border-line bg-offwhite p-7 transition hover:-translate-y-1 hover:border-court hover:bg-white hover:shadow-xl">
                    <div className="flex h-24 w-20 shrink-0 flex-col-reverse gap-[2px]">
                      {sys.layers.filter((l) => l.viz !== "line").map((l) => (
                        <div key={l.id} style={{ background: l.color, flex: l.weight }} className="rounded-[2px]" />
                      ))}
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-terra">{sys.totalThickness} · {sys.headlineStandard}</p>
                      <h3 className="mt-1 text-xl font-bold text-navy">{sys.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{sys.description}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-court">Open in layer visualiser <ArrowUpRight size={16} /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Products used" title="The SOSICO materials in this surface." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recProducts.map((p) => (
              <Link key={p.slug} href={`${divisionMeta[p.division].href}#${p.slug}`} className="group rounded-2xl border border-line bg-white p-5 transition hover:border-court hover:shadow-lg">
                <p className="font-mono text-[11px] text-slate-400">{p.sku} · Division {p.division}</p>
                <p className="mt-1 font-heading font-bold text-navy group-hover:text-court">{p.name}</p>
                <p className="mt-1 text-sm text-slate-600">{p.category}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={s.faqs} title={`${s.short} flooring — common questions`} />

      <section className="border-t border-line bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow text-court">Other sports</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/sports/${o.slug}`} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-terra hover:bg-terra hover:text-white">
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
