"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { Clock, ActivitySquare, TrendingDown } from "lucide-react";

const stats = [
  {
    icon: Clock,
    value: "18–24 Months",
    title: "Average Identification Delay",
    description:
      "Many patients wait months before a confirmed clinical assessment.",
  },
  {
    icon: TrendingDown,
    value: "60%",
    title: "Neuronal Loss",
    description:
      "Significant neurological change may occur before identification.",
  },
  {
    icon: ActivitySquare,
    value: "5–7 Years",
    title: "Silent Progression",
    description:
      "Disease processes often begin years before clear clinical signs emerge.",
  },
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="bg-white py-32"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
              The Problem
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
              The data that matters most in health and public services
              sits in places where you can&apos;t simply point an AI at it.
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-8 text-slate-600">
              Health records, clinical trials, children&apos;s assessments,
              patient histories. The stakes are high, the rules are strict,
              and a wrong or unexplainable answer has consequences for real
              people. That&apos;s the ground Rokalin is built for.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We close the gap between the data these sectors hold and the AI
              they&apos;re allowed to run. One cloud platform pools and
              normalises the data, reasons over it against a knowledge graph,
              and produces output that arrives ready for the standards
              regulators already require. You get the answer and the working
              behind it, together.
            </p>
          </div>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="rounded-3xl border border-slate-200 bg-[#EEF1F6] p-8"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#3E6B63] shadow-sm">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="text-4xl font-semibold text-slate-950">
                {item.value}
              </h3>

              <h4 className="mt-4 text-lg font-semibold text-slate-900">
                {item.title}
              </h4>

              <p className="mt-4 leading-7 text-slate-600">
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