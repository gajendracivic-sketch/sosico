import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { MediaKey } from "@/lib/media";

const steps: { n: string; photo: MediaKey; title: string; text: string }[] = [
  {
    n: "01",
    photo: "factory",
    title: "Formulated & made in Rajasthan",
    text: "Acrylic emulsions, PU binders and rubber granules are produced at our Reengus (Sikar) plant — one source for every layer, so chemistry stays compatible from primer to line paint.",
  },
  {
    n: "02",
    photo: "lab",
    title: "Tested batch by batch",
    text: "Viscosity, solids, abrasion, slip and UV-fastness are checked in our in-house QC lab before any drum is released, with a batch certificate that travels with the shipment.",
  },
  {
    n: "03",
    photo: "install",
    title: "Applied with technical support",
    text: "Application guides, substrate checklists and on-site technical supervision help contractors install each system exactly as specified.",
  },
];

export default function FactoryToFinish() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="From our factory to your finish"
          title="We control the chemistry. You get a surface that performs."
          intro="Every SOSICO system is designed, manufactured and quality-checked under one roof — then supported on site until the last line is painted."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-offwhite">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Photo name={s.photo} className="absolute inset-0" sizes="(min-width: 1024px) 33vw, 100vw" imgClassName="transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-mono text-xs font-bold text-navy backdrop-blur">{s.n}</span>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
