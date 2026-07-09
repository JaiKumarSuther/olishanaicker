import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spark } from "@/components/ui/Spark";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { NUGGETS, BRAND } from "@/lib/content";

const TILTS = ["-rotate-1", "rotate-[0.4deg]", "rotate-1"];

export function Nuggets() {
  return (
    <section id="nuggets" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionLabel>Wisdom nuggets</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
              Small enough to remember.{" "}
              <span className="italic text-emerald">Heavy enough to matter.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-ink-soft lg:text-right">
              A taste of the weekly videos — reframes you can carry into your
              very next meeting.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {NUGGETS.map((n, i) => (
            <RevealItem key={n.theme}>
              <figure
                className={`glint flex h-full flex-col rounded-[1.5rem] border border-line-strong bg-gold-ghost/60 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:rotate-0 hover:bg-paper hover:shadow-[0_34px_68px_-40px_rgba(9,37,22,0.45)] ${TILTS[i]}`}
              >
                <Spark className="h-4 w-4" twinkle />
                <blockquote className="mt-4 flex-1 font-display text-[1.25rem] font-medium italic leading-relaxed text-ink">
                  &ldquo;{n.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-line-strong/70 pt-4">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-gold-deep">
                    On {n.theme}
                  </span>
                  <span className="font-display text-sm italic text-ink-muted">— Olisha</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-10 text-center">
          <a
            href={BRAND.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-display text-[1.1rem] font-semibold italic text-emerald transition-colors hover:text-gold-deep"
          >
            New nuggets every week on YouTube
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
