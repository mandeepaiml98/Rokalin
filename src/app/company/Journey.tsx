"use client";

import Container from "@/components/ui/Container";

export default function Journey() {
  return (
    <section className="py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <h2 className="text-5xl font-semibold leading-tight lg:col-span-4">
            Why we start with pharma
          </h2>

          <p className="text-xl leading-9 text-slate-600 lg:col-span-7 lg:col-start-6">
            Pharma sets the hardest compliance bar in the industry. Building there
            first means the foundation is strong enough for everywhere else.
            Government, local authorities, universities and the NHS all run on that
            same base, so each new sector we enter starts from proven ground rather
            than a blank page.
          </p>
        </div>
      </Container>
    </section>
  );
}