"use client";

import Container from "../ui/Container";
import { motion } from "framer-motion";
import {
  Brain,
  Database,
  Activity,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: Activity,
    title: "Collect",
    text: "Data comes in from sensors, records, imaging and omics, securely and with lineage tracked from the start.",
  },
  {
    icon: Database,
    title: "Unify",
    text: "Different modalities are standardized into one intelligent clinical dataset.",
  },
  {
    icon: Brain,
    title: "Reason",
    text: "Explainable clinical intelligence identifies patterns and surfaces evidence, with its reasoning kept visible throughout.",
  },
  {
    icon: Sparkles,
    title: "Deliver",
    text: "Explainable insights support clinicians with earlier, more informed decisions.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-36 bg-[#FAFBFC]"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            How It Works
          </p>

          <h2 className="mt-6 text-5xl font-semibold text-slate-950">
            From Clinical Data
            <br />
            to Explainable Intelligence
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Rokalin turns fragmented, regulated data into structured,
            provenance-tracked evidence through one continuous, auditable pipeline.
          </p>
        </motion.div>

        <div className="mt-24 grid gap-10 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3E6B63]/10">
                    <Icon className="h-8 w-8 text-[#3E6B63]" />
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {step.text}
                  </p>
                </div>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-8 top-1/2 hidden text-slate-300 lg:block"
                    size={32}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}