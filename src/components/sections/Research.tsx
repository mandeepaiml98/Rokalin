"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { Brain, Cpu, Database, Shield } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    title: "Domain-Specific Reasoning",
    description:
      "Built on knowledge graphs tuned to the field it serves, whether that's biomedical evidence, an education framework or a clinical pathway, rather than generic healthcare AI.",
  },
  {
    icon: Database,
    title: "Multimodal Learning",
    description:
      "Combines motor symptoms, muscle activation, movement and cognitive function into one unified, structured clinical representation.",
  },
  {
    icon: Cpu,
    title: "Explainable AI",
    description:
      "Every prediction is supported by transparent evidence, helping clinicians understand—not replace—the decision process.",
  },
  {
    icon: Shield,
    title: "Clinical Grade",
    description:
      "Designed with privacy, security and healthcare workflows in mind from the very beginning.",
  },
];

export default function Research() {
  return (
    <section id="research" className="py-36 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            Science & Technology
          </p>

          <h2 className="mt-6 text-5xl font-semibold leading-tight text-slate-950">
            Built on evidence
            <br />
            that holds up under scrutiny.
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Rokalin pairs domain expertise with a reasoning engine built for
            regulated ground, so the people using it can confidently
            understand, evaluate and stand behind every output.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {technologies.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                }}
                className="rounded-3xl border border-slate-200 bg-[#FAFBFC] p-10 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              >
                <Icon className="h-10 w-10 text-[#3E6B63]" />

                <h3 className="mt-6 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}