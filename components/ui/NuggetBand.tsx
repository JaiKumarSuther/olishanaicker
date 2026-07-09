import { Spark } from "./Spark";

const ITEMS = [
  "bring it on, Monday",
  "clarity over chaos",
  "energy is a budget",
  "uninspired \u2192 unstoppable",
  "wisdom nuggets, weekly",
];

export function NuggetBand() {
  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {ITEMS.map((s, i) => (
        <li key={i} className="flex items-center">
          <span className="whitespace-nowrap px-9 font-display text-lg italic text-cream/85 sm:px-11 sm:text-xl">
            {s}
          </span>
          <Spark className="h-3.5 w-3.5 text-gold-bright" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-y border-emerald-dark bg-emerald py-4">
      <div className="marquee-track relative">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
