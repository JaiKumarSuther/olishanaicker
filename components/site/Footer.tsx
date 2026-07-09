import Image from "next/image";
import { BRAND, NAV_LINKS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-emerald-dark text-white">
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Image src="/logo-white.png" alt="Olisha Naicker — Wisdom Nuggets" width={150} height={150} className="h-auto w-36" />
            <p className="mt-5 text-sm leading-relaxed text-white/60">{BRAND.description}</p>
          </div>

          <div className="flex flex-wrap gap-14">
            <nav aria-label="Footer">
              <p className="eyebrow text-white/40">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm font-medium text-white/70 transition-colors hover:text-gold-bright">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="eyebrow text-white/40">Follow</p>
              <ul className="mt-4 space-y-2.5">
                <li><a href={BRAND.youtube} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white/70 transition-colors hover:text-gold-bright">YouTube — Wisdom Nuggets</a></li>
                <li><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white/70 transition-colors hover:text-gold-bright">Instagram — @olishanaicker</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/40">
            &copy; {new Date().getFullYear()} {BRAND.name} &middot; {BRAND.sub}
          </p>
          <p className="font-display text-sm italic text-white/40">uninspired &rarr; unstoppable</p>
        </div>
      </div>
    </footer>
  );
}
