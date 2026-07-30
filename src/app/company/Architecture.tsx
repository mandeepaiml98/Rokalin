"use client";

import Container from "@/components/ui/Container";

export default function Architecture() {
  return (
    <section className="py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <h2 className="text-5xl font-semibold leading-tight lg:col-span-4">
            Four layers, one compliance-native cloud
          </h2>

          <p className="text-xl leading-9 text-slate-600 lg:col-span-7 lg:col-start-6">
            Ingestion and normalisation handle HL7, FHIR R4 and DICOM, with
            de-identification and provenance attached at source. The dataset
            builder maps ontologies, timelines and lineage into cross-modal
            cohorts. The reasoning engine runs auditable, provenance-aware
            inference over a knowledge graph. Regulatory output comes out the
            other side, ready for submission.
          </p>
        </div>
      </Container>
    </section>
  );
}
