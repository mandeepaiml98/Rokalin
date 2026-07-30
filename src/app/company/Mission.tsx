"use client";

import Container from "@/components/ui/Container";

export default function Mission() {
  return (
    <section className="py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <h2 className="text-5xl font-semibold leading-tight lg:col-span-4">
            Our Mission
          </h2>

          <p className="text-xl leading-9 text-slate-600 lg:col-span-7 lg:col-start-6">
            Around 44% of life-science organisations can&apos;t validate AI to FDA 21 CFR
            Part 11 or EMA GxP in-house, and public bodies hit the same wall on
            transparency. The technology exists; the ability to prove it is what&apos;s
            missing. We build the proof in from the start, so the people using our
            software can explain every output to the person it affects.
          </p>
        </div>
      </Container>
    </section>
  );
}