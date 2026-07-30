"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { Layers, BrainCircuit, ArrowUpRightSquare, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Ingestion",
    description:
      "Data comes in from sensors, records, imaging and omics, normalised, de-identified and lineage-tracked.",
  },
  {
    icon: BrainCircuit,
    title: "Reasoning",
    description:
      "The reasoning engine runs provenance-aware inference over a biomedical and domain knowledge graph.",
  },
  {
    icon: ArrowUpRightSquare,
    title: "Output",
    description:
      "The platform assembles submission-ready evidence and serves it on-premise, in a private cloud or hybrid.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description:
      "Every output carries its own evidence, and the model gets sharper the more it sees.",
  },
];

export default function Platform() {
  return (
    <section
      id="platform"
      className="bg-[#F5F3F0] py-32"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            The Platform
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl">
            How the platform works
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            One cloud platform takes sensor, clinical and unstructured data
            through ingestion, reasoning and output, with the evidence trail
            attached at every step rather than bolted on at the end.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-sm uppercase tracking-[0.08em] text-slate-500">
            Algorithm-agnostic. HIPAA, UK GDPR and ISO 27001 aligned.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              className="rounded-3xl border border-white/60 bg-white/70 backdrop-blur-sm p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3E6B63]/10 text-[#3E6B63]">
                <Icon className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-semibold text-slate-950">
                {feature.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                {feature.description}
              </p>
            </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}