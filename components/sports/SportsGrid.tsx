import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { sports } from "@/lib/sports";

export default function SportsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sports.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 0.08}>
          <Link
            href={`/sports/${s.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-navy sm:aspect-[4/4.6]"
          >
            <Photo
              name={s.photo}
              className="absolute inset-0"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              imgClassName="transition duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
              <p className="eyebrow text-leaf">{s.standards[0]}</p>
              <h3 className="mt-2 text-2xl font-bold">{s.name}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-200">{s.tagline}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition group-hover:bg-terra">
                Explore {s.short} <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
