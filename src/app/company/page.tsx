import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

import Mission from "./Mission";
import Vision from "./Vision";
import Architecture from "./Architecture";
import Journey from "./Journey";

import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Company",
  description:
    "We want the sectors that carry the most responsibility, health, public services and education, to use AI with confidence rather than caution.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Vision"
        title="AI that can show its working"
        description="We want the sectors that carry the most responsibility, health, public services and education, to use AI with confidence rather than caution."
      />

    <section id="mission" className="scroll-mt-32">
  <Mission />
</section>

<section id="vision" className="scroll-mt-32">
  <Vision />
</section>

<section id="architecture" className="scroll-mt-32">
  <Architecture />
</section>

<section id="journey" className="scroll-mt-32">
  <Journey />
</section>
      <CTA />
    </>
  );
}