import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "One compliance-native cloud that turns sensor, clinical and unstructured data into provenance-tracked, submission-ready evidence.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="One compliance-native cloud, built to hold up under scrutiny."
        description="Rokalin brings sensor, clinical and unstructured data through ingestion, reasoning and output, with the evidence trail attached from the first line of code."
      />

      <CTA />
    </>
  );
}
