import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spark } from "@/components/ui/Spark";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/lib/content";

const FACTS = [
  "Workplace strategist \u2014 focused on careers, energy and clarity",
  "Weekly Wisdom Nuggets on YouTube, daily nuggets on Instagram",
  "Coaching for professionals ready to stop feeling stuck",
];

export function About() {
  return (
    <section id="about" className="grain relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 [&>*]:min-w-0">
        {/* editorial monogram card */}
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="relative overflow-hidden rounded-[1.7rem] border border-emerald-dark/30 bg-emerald shadow-[0_50px_100px_-48px_rgba(9,37,22,0.85)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(214,163,58,0.24),transparent_58%)]" />

              <div className="relative flex aspect-[4/4.6] flex-col justify-between p-9">
                <div>
                  <p className="eyebrow text-gold-bright">The coach</p>
                  <h3 className="mt-4 font-display text-5xl font-semibold leading-[1.02] text-white">
                    Olisha
                    <br />
                    Naicker
                  </h3>
                  <p className="mt-4 font-display text-xl italic text-white/70">
                    workplace strategist &amp; career coach
                  </p>
                </div>

                <div className="space-y-2.5 font-display text-lg italic text-white/55">
                  <p>clarity &middot; energy &middot; momentum</p>
                  <p className="inline-flex items-center gap-2 text-gold-bright">
                    <Spark className="h-4 w-4 text-gold-bright" twinkle /> wisdom nuggets, weekly
                  </p>
                </div>

                <div className="flex items-end justify-between">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-white/50">
                    Corporate Wisdom Nuggets
                  </p>
                  <Image src="/mark-white.png" alt="" width={34} height={55} className="h-12 w-auto opacity-90" />
                </div>
              </div>
            </div>

            <div className="floaty absolute -bottom-5 -right-3 rounded-2xl border border-line-strong bg-paper px-5 py-3.5 shadow-[0_22px_50px_-24px_rgba(9,37,22,0.5)] sm:-right-7" style={{ "--tilt": "2deg" } as React.CSSProperties}>
              <p className="font-display text-base font-semibold text-ink">bring-it-on Mondays</p>
              <p className="mt-0.5 font-display text-sm italic text-gold-deep">start here</p>
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <Reveal delay={0.1}>
          <SectionLabel>About Olisha</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
            I&rsquo;ve been where you are &mdash;{" "}
            <span className="italic text-emerald">and I found the way out.</span>
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
            <p>
              <span className="float-left mr-2.5 font-display text-6xl font-semibold leading-[0.78] text-emerald">
                T
              </span>
              here was a version of my week that ran on dread. Sunday nights that
              belonged to Monday. Days that ended empty no matter how much I gave.
              If that&rsquo;s where you are right now &mdash; that&rsquo;s exactly
              where I was, a couple of years back.
            </p>
            <p>
              What changed wasn&rsquo;t working harder. It was strategy: seeing the
              real drains clearly, protecting my energy on purpose, and letting
              momentum do the rest. Now I help other professionals make the same
              shift &mdash; through weekly Wisdom Nuggets and one-on-one coaching.
            </p>
          </div>

          <ul className="mt-8 space-y-4">
            {FACTS.map((f, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold-ghost">
                  <Spark className="h-4 w-4 text-gold-deep" />
                </span>
                <p className="text-[0.98rem] leading-relaxed text-ink-soft">{f}</p>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href={BRAND.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-sheen group inline-flex items-center gap-2.5 rounded-full bg-emerald px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-deep hover:-translate-y-0.5"
            >
              <span className="relative z-[1] inline-flex items-center gap-2.5">
                Watch on YouTube
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-3.5 text-sm font-bold text-ink transition-all duration-300 hover:border-gold/70 hover:-translate-y-0.5"
            >
              Follow on Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
