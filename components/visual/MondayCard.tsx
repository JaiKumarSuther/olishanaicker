"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Spark } from "@/components/ui/Spark";

/**
 * The signature visual: a desk-calendar page for MONDAY.
 * The old word gets struck through in gold marker, and its replacement is
 * written in beneath — her exact brand promise ("uninspired" → "unstoppable"),
 * cycling through the transformations her coaching is about.
 */

const FLIPS: [string, string][] = [
  ["uninspired.", "unstoppable."],
  ["\u201cugh, Monday.\u201d", "\u201cbring it on.\u201d"],
  ["running on empty.", "fully recharged."],
  ["stuck.", "moving."],
];

// phase: 0 = old word shown · 1 = strike drawn · 2 = new word written
const T_STRIKE = 1400;
const T_NEW = 900;
const T_HOLD = 2600;

export function MondayCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setPhase(2); return; }
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), T_STRIKE);
    const t2 = setTimeout(() => setPhase(2), T_STRIKE + T_NEW);
    const t3 = setTimeout(() => setI((v) => (v + 1) % FLIPS.length), T_STRIKE + T_NEW + T_HOLD);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, i, reduce]);

  const [oldWord, newWord] = FLIPS[i];

  return (
    <div ref={ref} className="relative">
      {/* floating nugget quote chips */}
      <div className="floaty absolute -left-4 top-6 z-10 hidden max-w-[210px] rounded-2xl border border-line-strong bg-paper px-4 py-3.5 shadow-[0_20px_44px_-22px_rgba(9,37,22,0.4)] md:block" style={{ "--tilt": "-2.5deg" } as React.CSSProperties}>
        <Spark className="h-3 w-3" />
        <p className="mt-1.5 font-display text-[0.95rem] italic leading-snug text-ink/85">
          Energy is a budget, not a personality trait.
        </p>
      </div>
      <div className="floaty absolute -right-3 bottom-20 z-10 hidden max-w-[200px] rounded-2xl border border-line-strong bg-paper px-4 py-3.5 shadow-[0_20px_44px_-22px_rgba(9,37,22,0.4)] md:block [animation-delay:2.4s]" style={{ "--tilt": "2deg" } as React.CSSProperties}>
        <Spark className="h-3 w-3" />
        <p className="mt-1.5 font-display text-[0.95rem] italic leading-snug text-ink/85">
          Stuck is a signal to see clearer, not push harder.
        </p>
      </div>

      {/* the calendar card */}
      <div className="glint relative mx-auto max-w-[440px] overflow-hidden rounded-[1.7rem] border border-line-strong bg-paper shadow-[0_50px_100px_-44px_rgba(9,37,22,0.55)]">
        {/* binding holes */}
        <div className="relative flex items-center justify-center gap-14 border-b border-line bg-cream-deep/60 py-4">
          <span className="h-3.5 w-3.5 rounded-full bg-ink/10 ring-4 ring-paper" />
          <span className="h-3.5 w-3.5 rounded-full bg-ink/10 ring-4 ring-paper" />
        </div>

        {/* month header */}
        <div className="bg-emerald px-7 py-4 text-center">
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.34em] text-gold-bright">
            This week &middot; every week
          </p>
        </div>

        {/* the day */}
        <div className="relative px-7 pb-9 pt-8 text-center sm:px-9">
          <p className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-[3.4rem]">
            Monday
          </p>
          <div className="rule-gold mx-auto mt-4 w-3/4" />

          <div className="mt-7 flex min-h-[130px] flex-col items-center justify-center gap-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-3"
              >
                {/* the old feeling — struck through */}
                <span className="relative inline-block px-2">
                  <span className="font-display text-2xl italic text-ink-muted sm:text-[1.7rem]">
                    {oldWord}
                  </span>
                  <svg viewBox="0 0 200 20" className="absolute inset-x-0 top-1/2 h-4 w-full -translate-y-1/2" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path
                      d="M4 11 C 55 7, 140 14, 196 9"
                      fill="none"
                      stroke="#d6a33a"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: phase >= 1 ? 1 : 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      opacity="0.9"
                    />
                  </svg>
                </span>

                {/* the rewrite */}
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2.5"
                >
                  <Spark className="h-4 w-4" twinkle />
                  <span className="font-display text-3xl font-semibold italic text-emerald sm:text-[2.15rem]">
                    {newWord}
                  </span>
                  <Spark className="h-4 w-4" twinkle />
                </motion.span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* nugget mark, resting at the base */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="rule-gold w-16" />
            <Image src="/mark.png" alt="" width={22} height={36} className="h-9 w-auto" />
            <span className="rule-gold w-16" />
          </div>
        </div>

        {/* footer strip */}
        <div className="flex items-center justify-between border-t border-line bg-cream-deep/60 px-6 py-3.5">
          <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
            The Monday rewrite
          </p>
          <div className="flex gap-1.5">
            {FLIPS.map((_, k) => (
              <span
                key={k}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-gold" : "w-1.5 bg-line-strong"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
