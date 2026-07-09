import { Spark } from "./Spark";
import { cn } from "@/lib/cn";

export function SectionLabel({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "eyebrow inline-flex items-center gap-2.5",
        tone === "light" ? "text-emerald" : "text-gold-bright",
        className
      )}
    >
      <Spark className="h-3 w-3" />
      {children}
      <Spark className="h-3 w-3" />
    </p>
  );
}
