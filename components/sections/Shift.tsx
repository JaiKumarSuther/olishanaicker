import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SHIFT } from "@/lib/content";

export function Shift() {
  return (
    <section id="shift" className="relative overflow-hidden bg-emerald py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-[520px] -translate-x-1/2 rounded-full bg-gold/[0.14] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-[420px] rounded-full bg-emerald-soft/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 [&>*]:min-w-0">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionLabel tone="dark">The shift</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.01em] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
                Unstoppable isn&rsquo;t a personality.{" "}
                <span className="italic text-gold-bright">It&rsquo;s a sequence.</span>
              </h2>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-white/70">
                The professionals who seem effortless aren&rsquo;t working harder than
                you. They&rsquo;ve done these three things — usually in this order.
              </p>
              <p className="mt-8 font-display text-xl italic text-white/55">
                &ldquo;You can&rsquo;t pour from an empty cup. But you can stop the leaks.&rdquo;
              </p>
            </div>
          </Reveal>

          <RevealGroup className="flex flex-col gap-5">
            {SHIFT.map((s) => (
              <RevealItem key={s.n}>
                <div className="group flex flex-col gap-5 rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-7 backdrop-blur-sm transition-all duration-500 hover:border-gold/50 hover:bg-white/[0.08] sm:flex-row sm:items-start sm:gap-7 sm:p-8">
                  <span className="font-display text-[3.2rem] font-medium italic leading-none text-gold-bright/35 transition-colors duration-500 group-hover:text-gold-bright/70">
                    {s.n}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                      <span className="font-display text-[1rem] italic text-gold-bright/85">{s.line}</span>
                    </div>
                    <p className="mt-2.5 max-w-lg text-[0.95rem] leading-relaxed text-white/70">{s.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
