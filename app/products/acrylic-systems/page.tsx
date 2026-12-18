import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { divisionMeta, productsByDivision } from "@/lib/products";
import JsonLd from "@/components/seo/JsonLd";
import { abs, breadcrumbLd, SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Acrylic Court Coating Manufacturer — Tennis, Pickleball, Basketball Paint",
  description:
    "100 % acrylic sports court coatings made in India: primer, resurfacer, cushion coats, textured colour coat and line paint for tennis, pickleball, basketball and multi-sport courts. Supplied in India and the UAE.",
  alternates: { canonical: "/products/acrylic-systems" },
};

const meta = divisionMeta.A;

export default function Page() {
  const list = productsByDivision("A");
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
      <JsonLd data={[ld, breadcrumbLd([{ name: "Acrylic Court Coatings", path: meta.href }])]} />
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
          <ProductCatalogue division="A" />
        </div>
      </section>
    </>
  );
}
