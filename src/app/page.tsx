import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import ClinicalIntelligence from "@/components/sections/ClinicalIntelligence";
import Platform from "@/components/sections/Platform";
import HowItWorks from "@/components/sections/HowItWorks";
import Applications from "@/components/sections/Applications";
import Research from "@/components/sections/Research";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <ClinicalIntelligence />
      <Platform />
      <HowItWorks />
      <Applications />
      <Research />
      <About />
      <CTA />
    </>
  );
}