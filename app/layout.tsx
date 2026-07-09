import type { Metadata } from "next";
import { fraunces, karla } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Olisha Naicker — Wisdom Nuggets | Workplace Strategist & Career Coach",
    template: "%s · Olisha Naicker",
  },
  description:
    "Workplace strategist and career coach Olisha Naicker helps overloaded professionals turn 'uninspired' into 'unstoppable' — through weekly Wisdom Nuggets and one-on-one coaching.",
  icons: { apple: "/apple-icon.png" },
  openGraph: {
    title: "Olisha Naicker — Wisdom Nuggets",
    description: "Turn 'uninspired' into 'unstoppable.' Weekly wisdom nuggets and career coaching.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${karla.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
