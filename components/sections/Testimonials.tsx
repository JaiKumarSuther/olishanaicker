import { SectionLabel } from "@/components/ui/SectionLabel";
import { Spark } from "@/components/ui/Spark";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel className="justify-center">In their words</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
            The spark,{" "}
            <span className="italic text-emerald">coming back.</span>
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <RevealItem key={t.name}>
              <figure className="flex h-full flex-col rounded-[1.5rem] border border-line-strong bg-cream p-8 transition-all duration-500 hover:-translate-y-1.5 hover:bg-paper hover:shadow-[0_34px_68px_-40px_rgba(9,37,22,0.45)]">
                <Spark className="h-4 w-4" />
                <blockquote className="mt-4 flex-1 font-display text-[1.1rem] italic leading-relaxed text-ink/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-display text-[1.02rem] font-semibold text-ink">{t.name}</p>
                  <p className="mt-0.5 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-deep">
                    {t.context}
                  </p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-8 text-center">
          <p className="text-sm text-ink-muted">Sample stories, shown for layout — replace with real client words.</p>
        </Reveal>
      </div>
    </section>
  );
}
