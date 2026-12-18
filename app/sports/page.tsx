import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SportsGrid from "@/components/sports/SportsGrid";

export const metadata: Metadata = {
  title: "Surfaces by Sport",
  description:
    "Acrylic, polyurethane and rubber surfacing systems for tennis, pickleball, basketball, athletics tracks, indoor halls and playgrounds — by SOSICO Sports Flooring.",
};

export default function SportsPage() {
  return (
    <>
      <PageHero
        photo="hero"
        eyebrow="Surfaces by sport"
        title="Start with the game. We engineer the surface."
        intro="Pick your sport to see the recommended build-up, the SOSICO products in each layer, key dimensions and the standards the surface is designed around."
      />
      <section className="bg-offwhite py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SportsGrid />
        </div>
      </section>
    </>
  );
}
