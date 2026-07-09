"use client";

import { motion, useReducedMotion } from "motion/react";
import { MondayCard } from "@/components/visual/MondayCard";
import { Spark } from "@/components/ui/Spark";
import { BRAND } from "@/lib/content";

const TRUST = [
  { k: "Focus", v: "Careers & energy" },
  { k: "Cadence", v: "New nuggets weekly" },
  { k: "Style", v: "Honest & practical" },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="grain relative overflow-hidden pt-[76px]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-44 top-[-6rem] h-[540px] w-[540px] rounded-full bg-gold/[0.1] blur-3xl" />
        <div className="absolute -left-44 bottom-[-8rem] h-[480px] w-[480px] rounded-full bg-emerald/[0.07] blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28 lg:pt-16 [&>*]:min-w-0">
        {/* copy */}
        <div>
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow inline-flex items-center gap-2.5 text-emerald"
          >
            <Spark className="h-3 w-3" />
            {BRAND.role}
          </motion.p>

          <motion.h1
            initial={reduce ? undefined : { opacity: 0, y: 26 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.01em] text-ink sm:text-6xl lg:text-[4.3rem]"
          >
            You weren&rsquo;t built
            <br />
            to feel{" "}
            <span className="relative italic text-ink-muted">
              this tired
              <svg viewBox="0 0 200 16" className="absolute inset-x-0 top-[58%] h-3 w-full" preserveAspectRatio="none" aria-hidden="true">
                <motion.path
                  d="M4 9 C 55 5, 140 12, 196 7"
                  fill="none" stroke="#d6a33a" strokeWidth="4.5" strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  opacity="0.9"
                />
              </svg>
            </span>
            <br />
            <span className="italic text-emerald">at work.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-[1.1rem] leading-relaxed text-ink-soft"
          >
            I&rsquo;m <span className="font-bold text-ink">Olisha Naicker</span> — workplace
            strategist and career coach. I help overloaded professionals find their
            clarity, protect their energy, and turn{" "}
            <em className="font-display text-ink">&ldquo;uninspired&rdquo;</em> into{" "}
            <em className="font-display text-emerald">&ldquo;unstoppable.&rdquo;</em>{" "}
            One wisdom nugget at a time.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#work"
              className="cta-sheen group inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald px-8 py-4 text-[0.95rem] font-bold text-white shadow-[0_20px_46px_-18px_rgba(14,52,33,0.85)] transition-all duration-300 hover:bg-emerald-deep hover:-translate-y-0.5"
            >
              <span className="relative z-[1] inline-flex items-center gap-2.5">
                Work with Olisha
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a
              href={BRAND.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-line-strong bg-paper/80 px-8 py-4 text-[0.95rem] font-bold text-ink backdrop-blur transition-all duration-300 hover:border-gold/70 hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#ff0000]" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
              </svg>
              Watch Wisdom Nuggets
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-11 grid max-w-lg grid-cols-3 divide-x divide-line-strong border-y border-line-strong py-5"
          >
            {TRUST.map((s) => (
              <div key={s.k} className="px-3 first:pl-0 last:pr-0 sm:px-4">
                <dt className="text-[0.55rem] font-bold uppercase tracking-[0.2em] text-ink-muted">{s.k}</dt>
                <dd className="mt-1.5 font-display text-[0.98rem] font-semibold leading-snug text-ink">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Monday card */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 34, rotate: 1.2 }}
          animate={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <MondayCard />
        </motion.div>
      </div>
    </section>
  );
}
