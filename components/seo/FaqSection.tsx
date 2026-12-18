import { ChevronDown } from "lucide-react";
import JsonLd from "./JsonLd";
import { faqLd, type Faq } from "@/lib/seo";

export default function FaqSection({ faqs, title = "Frequently asked questions", eyebrow = "FAQ", bg = "bg-white" }: { faqs: Faq[]; title?: string; eyebrow?: string; bg?: string }) {
  return (
    <section className={`${bg} py-20 sm:py-24`}>
      <JsonLd data={faqLd(faqs)} />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="eyebrow text-court">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
        <div className="mt-10 divide-y divide-line rounded-3xl border border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-heading text-lg font-bold text-navy">
                <h3>{f.q}</h3>
                <ChevronDown className="mt-1 shrink-0 text-court transition group-open:rotate-180" size={20} />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
