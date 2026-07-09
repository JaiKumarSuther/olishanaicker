"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spark } from "@/components/ui/Spark";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { WORK } from "@/lib/content";

export function Work() {
  return (
    <section id="work" className="grain relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel className="justify-center">Work with Olisha</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
            Three ways in.{" "}
            <span className="italic text-emerald">Start anywhere.</span>
          </h2>
        </Reveal>

        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3">
          {WORK.map((w) => (
            <RevealItem key={w.title} className={w.featured ? "lg:-my-4" : ""}>
              <WorkCard w={w} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function WorkCard({ w }: { w: (typeof WORK)[number] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -7 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex h-full flex-col rounded-[1.6rem] border p-8 transition-shadow duration-500 ${
        w.featured
          ? "border-emerald-dark bg-emerald text-white shadow-[0_48px_96px_-44px_rgba(9,37,22,0.8)]"
          : "glint border-line-strong bg-paper hover:shadow-[0_34px_68px_-40px_rgba(9,37,22,0.45)]"
      }`}
    >
      {w.featured && (
        <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-emerald-dark shadow-md">
          <Spark className="h-2.5 w-2.5 text-emerald-dark" /> The real shift
        </span>
      )}

      <p className={`text-[0.6rem] font-bold uppercase tracking-[0.22em] ${w.featured ? "text-gold-bright" : "text-gold-deep"}`}>
        {w.tag}
      </p>
      <h3 className={`mt-3 font-display text-[1.5rem] font-semibold leading-snug ${w.featured ? "text-white" : "text-ink"}`}>
        {w.title}
      </h3>
      <p className={`mt-3 text-[0.94rem] leading-relaxed ${w.featured ? "text-white/75" : "text-ink-soft"}`}>
        {w.body}
      </p>

      <ul className="mt-6 flex flex-1 flex-col gap-2.5">
        {w.perks.map((p) => (
          <li key={p} className={`flex gap-2.5 text-[0.9rem] ${w.featured ? "text-white/85" : "text-ink-soft"}`}>
            <Spark className={`mt-1 h-3 w-3 shrink-0 ${w.featured ? "text-gold-bright" : ""}`} />
            {p}
          </li>
        ))}
      </ul>

      <a
        href={w.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`cta-sheen group relative mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
          w.featured
            ? "bg-gold text-emerald-dark shadow-[0_16px_38px_-14px_rgba(179,132,42,0.9)] hover:bg-gold-bright"
            : "bg-emerald text-white hover:bg-emerald-deep"
        }`}
      >
        <span className="relative z-[1] inline-flex items-center gap-2">
          {w.cta}
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </a>
    </motion.div>
  );
}
