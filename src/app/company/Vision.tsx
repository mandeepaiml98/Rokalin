"use client";

import Container from "@/components/ui/Container";

export default function Vision() {
  return (
    <section className="bg-[#EEF1F6] py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <h2 className="text-5xl font-semibold leading-tight lg:col-span-4">
            Our Vision
          </h2>

          <p className="text-xl leading-9 text-slate-600 lg:col-span-7 lg:col-start-6">
            Most AI tools give you an answer and ask you to take it on faith. In a
            hospital, a regulator&apos;s office or a child&apos;s school, faith isn&apos;t enough.
            Someone has to be able to see why the system reached its conclusion, trace
            it back to the evidence, and stand behind the decision. Rokalin builds for
            that world.
          </p>
        </div>
      </Container>
    </section>
  );
}