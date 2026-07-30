"use client";

import Container from "@/components/ui/Container";

const pillars = [
  {
    title: "Clinical Excellence",
    text: "Medical expertise ensures every solution is grounded in real clinical practice and patient care.",
  },
  {
    title: "Artificial Intelligence",
    text: "Explainable AI transforms complex neurological data into trusted clinical intelligence.",
  },
  {
    title: "Engineering",
    text: "Hardware, software and embedded systems work together to capture reliable multimodal data.",
  },
  {
    title: "Commercial Strategy",
    text: "Healthcare partnerships, product strategy and commercialization help translate innovation into impact.",
  },
];

export default function Advisors() {
  return (
    <section className="bg-slate-950 py-36 text-white">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#7FA89E]">
            One Team
          </p>

          <h2 className="mt-6 text-6xl font-semibold leading-tight">
            Different expertise.
            <br />
            One shared mission.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Rokalin brings together clinicians, engineers, researchers,
            manufacturing specialists and commercial leaders to build AI
            that the most regulated sectors can actually trust.
          </p>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur"
            >
              <h3 className="text-3xl font-semibold">
                {pillar.title}
              </h3>

              <p className="mt-6 leading-8 text-slate-300">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}