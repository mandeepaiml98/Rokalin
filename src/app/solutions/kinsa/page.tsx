import PageHero from "@/components/ui/PageHero";
import CTA from "@/components/sections/CTA";
import SolutionBody from "@/components/sections/SolutionBody";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KINSA — Clinical Intelligence",
  description:
    "KINSA is a clinical and pharma intelligence platform for early disease detection in neurology, starting with Parkinson's.",
};

export default function KinsaPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · KINSA"
        title="Clinical and pharma intelligence for early neurological disease detection."
        description="KINSA is a clinical and pharma intelligence platform for early disease detection in neurology, starting with Parkinson's."
      />

      <SolutionBody
        eyebrow="KINSA"
        iconName="activity"
        accent="#3E6B63"
        problemTitle="Neurological disease is typically identified years after it begins."
        problemBody="The average Parkinson's patient waits 18 to 24 months for a diagnosis after their first symptoms, and those symptoms begin years before that. By the time a neurologist confirms it, much of the damage is done. KINSA exists to shorten that window, so people are seen and supported far earlier than they are today."
        whoTitle="Neurologists and the patients waiting on a diagnosis."
        whoBody="KINSA is a clinical and pharma intelligence platform for early disease detection in neurology, starting with Parkinson's."
        howTitle="KINSA brings together the clinical evidence clinicians already gather."
        howBody="KINSA hardware captures standardised signals across motor symptoms, muscle activation, movement and cognitive function, and the platform runs multimodal analysis to produce a disease-risk score. Combined signals of this kind are a more reliable marker than a single clinician-administered scale, and they scale in a way a specialist's time never can."
        howPoints={[]}
        whyTitle="One platform, many indications."
        whyBody="Parkinson's is live and moving through clinical readiness. Multiple sclerosis and diabetic neuropathy follow on the same hardware, each new indication inheriting the clinical pathway the first one established. Designed from day one to IEC 60601, IEC 62304, ISO 14971 and UK GDPR. The ambition is a single platform that catches neurological disease early across conditions, before the window to act has closed."
      />

      <CTA />
    </>
  );
}
