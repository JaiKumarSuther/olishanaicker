import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { NuggetBand } from "@/components/ui/NuggetBand";
import { Pains } from "@/components/sections/Pains";
import { Shift } from "@/components/sections/Shift";
import { Work } from "@/components/sections/Work";
import { Nuggets } from "@/components/sections/Nuggets";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NuggetBand />
        <Pains />
        <Shift />
        <Work />
        <Nuggets />
        <About />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
