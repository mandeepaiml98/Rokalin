import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import CTA from "@/components/sections/CTA";
import SolutionBody from "@/components/sections/SolutionBody";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MATRiX-KG — Foundational Intelligence for Regulated Data",
  description:
    "MATRiX-KG is Rokalin's foundational intelligence layer, turning fragmented regulated data into trusted, auditable outcomes for every Rokalin solution.",
};

export default function MatrixKgPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · MATRiX-KG"
        title="The foundational intelligence layer behind every Rokalin solution."
        description="MATRiX-KG turns fragmented, regulated data into trusted, explainable outcomes — the shared foundation that KINSA, TRACE and CareNavigator are all built on."
      />

      <Container>
        <p className="mx-auto max-w-3xl pb-8 text-center text-lg leading-8 text-slate-600">
          A matrix-native, GPU-accelerated reasoning engine that thinks across
          biomedical data instead of one query at a time.
        </p>
      </Container>

      <SolutionBody
        eyebrow="MATRiX-KG"
        iconName="network"
        accent="#3E6B63"
        problemTitle="Regulated organisations can't easily turn their data into intelligence they can trust."
        problemBody="MATRiX-KG reasons over a typed knowledge graph of biomedical entities and relationships, built on established ontologies. Rather than returning a single score, it shows how signals co-occur, what the evidence is, and where the gaps sit, so a scientist can see the argument behind the finding."
        whoTitle="Every Rokalin solution, and the organisations behind them."
        whoBody="MATRiX-KG isn't sold on its own — it's the layer beneath KINSA, TRACE and CareNavigator."
        howTitle="What it helps teams do."
        howBody="MATRiX-KG is a matrix-native, GPU-accelerated reasoning engine that thinks across biomedical data instead of one query at a time."
        howPoints={[
          "Design and run clinical trials against cross-modal evidence.",
          "Stratify and recruit patients from longitudinal cohorts.",
          "Identify and rank drug targets.",
          "Assemble real-world evidence in a submission-ready form.",
        ]}
        whyTitle="Where it stands."
        whyBody="The engine is in active development, with a research collaboration underway with Dr Cynthia Sandor at Imperial College London's UK Dementia Research Institute on Parkinson's disease. Parkinson's is the first area we've curated to depth, because the need is acute and the data rewards careful reasoning, with adjacent neurology to follow on the same infrastructure."
      />

      <Container>
        <p className="mx-auto max-w-3xl pb-4 text-center text-sm uppercase tracking-[0.08em] text-slate-500">
          Provenance-first: every finding returns its confidence, its
          evidence trail and its gaps.
        </p>
      </Container>

      <CTA />
    </>
  );
}
