"use client";

import { motion } from "framer-motion";
import Photo from "./Photo";
import type { MediaKey } from "@/lib/media";

type Props = { eyebrow: string; title: string; intro: string; photo?: MediaKey; children?: React.ReactNode };

export default function PageHero({ eyebrow, title, intro, photo, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-36 text-white sm:pb-20 sm:pt-40">
      {photo && (
        <>
          <Photo name={photo} priority className="absolute inset-0" imgClassName="opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        </>
      )}
      <div className="tech-grid-dark absolute inset-0" />
      <div className="absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-court/40 blur-[120px]" />
      <div className="absolute -left-20 bottom-0 h-[260px] w-[260px] rounded-full bg-terra/20 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow text-terra">
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
        >
          {intro}
        </motion.p>
        {children && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
