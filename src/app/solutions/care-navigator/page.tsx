import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import CTA from "@/components/sections/CTA";
import SolutionBody from "@/components/sections/SolutionBody";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CareNavigator — Connected Care Coordination",
  description:
    "CareNavigator connects patients, clinicians and caregivers across the long-term care journey, bringing continuity to chronic and neurological care.",
};

export default function CareNavigatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions · CareNavigator"
        title="Continuity across a chronic condition's whole journey."
        description="CareNavigator connects the neurologist, the pharmacy, allied care and the caregiver into one coordinated view — so care that happens across many places is never lost between them."
      />

      <SolutionBody
        eyebrow="CareNavigator"
        iconName="heart-handshake"
        accent="#3E6B63"
        problemTitle="Chronic care happens. Coordination doesn't."
        problemBody="A person living with a chronic neurological condition moves through a series of disconnected encounters. The neurologist is seen once a quarter, the chemist fills prescriptions, physio is found by word of mouth, devices are bought on a tip, insurance is handled on paper. Nobody sees the whole picture, and too often one worried relative holds it together by phone."
        whoTitle="One consented record, built around the patient."
        whoBody="Appointments, medication and adherence, physio, speech and psychological support, assistive devices, insurance and the wider care team all sit against one consented patient record, with a clinician always in the loop. KINSA sits inside it, so the platform that coordinates the care also carries the disease intelligence that guides it."
        howTitle="Care Navigator connects that journey."
        howBody="A person living with a chronic neurological condition otherwise moves through disconnected encounters, with nobody seeing the whole picture. Care Navigator brings the neurologist, the pharmacy, allied care and the wider care team into one coordinated, consented view."
        howPoints={[]}
        whyTitle="Built on trust."
        whyBody="In health, trust is the whole thing. Care Navigator is designed around consent and data protection from the ground up, and links to national health infrastructure so a patient's record stays theirs to carry and share across everyone who cares for them."
      />

      <section className="py-24">
        <Container>
          <h2 className="text-4xl font-semibold text-slate-950">
            Parkinson&apos;s first
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            We start where coordination matters most. Parkinson&apos;s care
            is lifelong, team-based and timing-critical, so a shared record
            earns its place quickly. From there the model widens into
            adjacent neurology and broader chronic care, one condition at a
            time.
          </p>
        </Container>
      </section>

      <CTA />
    </>
  );
}
