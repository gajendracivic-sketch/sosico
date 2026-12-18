import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { divisionMeta, productsByDivision } from "@/lib/products";
import JsonLd from "@/components/seo/JsonLd";
import { abs, breadcrumbLd, SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "EPDM & SBR Rubber Granules Supplier — Shock Pads for Sports Flooring",
  description:
    "Graded SBR and virgin EPDM rubber granules and prefabricated rubber shock pad rolls for running tracks, playgrounds and turf — supplied across India, Dubai and the UAE.",
  alternates: { canonical: "/products/rubber-granules-rolls" },
};

const meta = divisionMeta.C;

export default function Page() {
  const list = productsByDivision("C");
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: meta.title,
    itemListElement: list.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        sku: p.sku,
        category: p.category,
        description: p.summary,
        url: abs(`${meta.href}#${p.slug}`),
        brand: { "@type": "Brand", name: "SOSICO" },
        manufacturer: { "@id": `${SITE}/#organization` },
        countryOfOrigin: "IN",
      },
    })),
  };
  return (
    <>
      <JsonLd data={[ld, breadcrumbLd([{ name: "Rubber Granules & Rolls", path: meta.href }])]} />
      <PageHero eyebrow={`${meta.kicker} · ${list.length} products`} title={meta.title} intro={meta.intro}>
        <div className="flex flex-wrap gap-2">
          {list.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-terra hover:text-white">
              {p.name}
            </a>
          ))}
        </div>
      </PageHero>
      <section className="bg-offwhite pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProductCatalogue division="C" />
        </div>
      </section>
    </>
  );
}
