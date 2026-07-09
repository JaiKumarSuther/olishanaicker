import Image from "next/image";
import { Spark } from "@/components/ui/Spark";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/lib/content";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-paper pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-emerald px-6 py-16 text-center shadow-[0_60px_120px_-52px_rgba(9,37,22,0.95)] sm:px-12 lg:py-20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-12%,rgba(214,163,58,0.32),transparent_58%)]" />
            <Image
              src="/mark-white.png"
              alt=""
              width={200}
              height={323}
              className="pointer-events-none absolute -left-10 top-1/2 h-[125%] w-auto -translate-y-1/2 opacity-[0.06]"
            />

            <div className="relative">
              <p className="inline-flex items-center gap-2 font-display text-2xl italic text-gold-bright">
                <Spark className="h-5 w-5 text-gold-bright" twinkle /> your unstoppable era
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-medium leading-[1.1] tracking-[-0.01em] text-white sm:text-4xl lg:text-[3.2rem]">
                It starts on a Monday.
                <br />
                <span className="italic text-gold-bright">Might as well be this one.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-relaxed text-white/70">
                Start with a free wisdom nugget this week — or reach out about
                coaching and let&rsquo;s build the shift together.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={BRAND.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-sheen group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-[0.95rem] font-bold text-emerald-dark shadow-[0_18px_44px_-16px_rgba(179,132,42,0.9)] transition-all duration-300 hover:bg-gold-bright hover:-translate-y-0.5"
                >
                  <span className="relative z-[1] inline-flex items-center gap-2.5">
                    Watch Wisdom Nuggets
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </a>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-8 py-4 text-[0.95rem] font-bold text-white transition-all duration-300 hover:border-gold-bright/70 hover:-translate-y-0.5"
                >
                  Enquire about coaching
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
