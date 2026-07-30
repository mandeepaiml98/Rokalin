import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import SolutionBody from "@/components/sections/SolutionBody";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TRACE — Explainable Evidence for Earlier SEN Identification",
  description:
    "TRACE helps practitioners identify special educational needs earlier and more fairly, by structuring evidence that already exists across schools and health services.",
};

export default function TracePage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · TRACE"
        title="Earlier, fairer identification of special educational needs."
        description="TRACE structures the evidence practitioners already gather — across early-years reviews, school observations and existing assessment tools — into a clear, explainable needs profile. A practitioner always makes the decision."
      />

      <SolutionBody
        eyebrow="TRACE"
        iconName="clipboard-check"
        accent="#3E6B63"
        problemTitle="Children's needs are identified late, and inconsistently, across settings."
        problemBody="Every frontline service in England already gathers observations about young children: the two-to-two-and-a-half-year review, the EYFS profile, the reception baseline, teacher and SENCO notes, validated screeners. What's been missing is anything that reasons across all of it, explains its conclusions, and carries them forward as the child grows."
        whoTitle="A practitioner decides."
        whoBody="TRACE identifies educational needs with a person in the loop, which keeps it firmly in the education domain and out of the medical-device regime by design. Built for local authorities, multi-academy trusts, schools, and early-years and health-visiting services."
        howTitle="TRACE turns scattered observations into one explainable evidence trail."
        howBody="TRACE fills that gap. It encodes the SEND Code of Practice and early-years frameworks as a knowledge graph, takes in observations from the touchpoints and tools that already exist, and produces an explainable, provenance-tracked needs profile that maps to the statutory Individual Support Plan. It reasons across evidence schools already hold, so it asks nothing new of already-stretched staff."
        howPoints={[
          "Works with LanguageScreen, WellComm and ASQ, treating their outputs as trusted inputs rather than replacing them.",
          "A human confirms every item before it enters the graph, so universal use stays realistic.",
          "Bias is measured across sex, EAL and disadvantage, so any flag can be explained.",
          "The longitudinal thread grows with the child, from early years through primary.",
        ]}
        whyTitle="Explainable, provenance-tracked, and built for the field it serves."
        whyBody="TRACE supports the decision and shows its working. It identifies educational needs with a person in the loop, which keeps it firmly in the education domain and out of the medical-device regime by design."
      />

      <CTA />
    </>
  );
}
