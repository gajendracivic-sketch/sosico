import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CourtVisualiser from "@/components/visualiser/CourtVisualiser";

export const metadata: Metadata = {
  title: "Court Colour Visualiser",
  description: "Design your tennis, pickleball, basketball or badminton court in SOSICO acrylic and PU colours, download the layout and request a quotation.",
};

export default function VisualiserPage() {
  return (
    <>
      <PageHero
        photo="texture"
        eyebrow="Court colour visualiser"
        title="Design your court. See it before it's coated."
        intro="Choose a sport, colour each zone from the SOSICO shade card, then download the layout or send it straight to our team for a quotation. All courts are drawn to scale."
      />
      <section className="relative -mt-10 bg-offwhite pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CourtVisualiser />
          <p className="mt-6 text-sm text-slate-500">
            On-screen colours are indicative. Ask for a physical SOSICO shade card or a coated sample panel before final approval.
          </p>
        </div>
      </section>
    </>
  );
}
