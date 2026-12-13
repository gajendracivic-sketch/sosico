import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { divisionMeta, productsByDivision } from "@/lib/products";

export const metadata: Metadata = {
  title: "Polyurethane Track & Indoor Systems — Division B",
  description: "1K / 2K PU primers, binders, self-levelling and Full-PUR casting resins for World Athletics tracks and FIBA / BWF indoor floors.",
};

const meta = divisionMeta.B;

export default function Page() {
  const list = productsByDivision("B");
  return (
    <>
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
          <ProductCatalogue division="B" />
        </div>
      </section>
    </>
  );
}
