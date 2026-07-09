import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spark } from "@/components/ui/Spark";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { PAINS } from "@/lib/content";

export function Pains() {
  return (
    <section id="familiar" className="grain relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel className="justify-center">Sound familiar?</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
            If work has been feeling{" "}
            <span className="italic text-emerald">heavier than it should&hellip;</span>
          </h2>
          <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">
            You&rsquo;re not imagining it. And you&rsquo;re definitely not alone.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {PAINS.map((p) => (
            <RevealItem key={p.title}>
              <article className="glint flex h-full flex-col rounded-[1.5rem] border border-line-strong bg-paper p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-40px_rgba(9,37,22,0.5)]">
                <h3 className="font-display text-[1.4rem] font-semibold leading-snug text-ink">
                  {p.title}
                </h3>
                <p className="mt-3.5 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{p.body}</p>
                <p className="mt-6 flex items-start gap-2.5 border-t border-line pt-5">
                  <Spark className="mt-1 h-3.5 w-3.5 shrink-0" />
                  <span className="font-display text-[1.02rem] italic leading-snug text-emerald">
                    {p.spark}
                  </span>
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
