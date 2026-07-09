import { cn } from "@/lib/cn";

/** The four-point spark from the logo — the brand's bullet mark. */
export function Spark({ className, twinkle }: { className?: string; twinkle?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("inline-block h-3.5 w-3.5 text-gold", twinkle && "twinkle", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5c.9 4.8 2 6.5 4.4 8-2.4 1.4-3.5 3.1-4.4 8-.9-4.9-2-6.6-4.4-8 2.4-1.5 3.5-3.2 4.4-8z" transform="rotate(0 12 12) translate(0 1.2)" />
    </svg>
  );
}
