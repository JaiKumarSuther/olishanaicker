import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ variant = "light", className }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)}>
      <Image
        src={variant === "light" ? "/mark.png" : "/mark-white.png"}
        alt=""
        width={25}
        height={40}
        className="h-10 w-auto transition-transform duration-500 group-hover:-translate-y-0.5"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.12rem] font-semibold tracking-[0.01em]",
            variant === "light" ? "text-ink" : "text-white"
          )}
        >
          Olisha Naicker
        </span>
        <span
          className={cn(
            "mt-1 text-[0.55rem] font-bold uppercase tracking-[0.32em]",
            variant === "light" ? "text-gold-deep" : "text-gold-bright"
          )}
        >
          Wisdom Nuggets
        </span>
      </span>
    </Link>
  );
}
