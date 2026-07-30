"use client";

import { motion } from "framer-motion";
import Container from "./Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EEF1F6] via-white to-[#F5F3F0] pt-40 pb-28">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3E6B63]/10 blur-[120px]" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#3E6B63]">
            {eyebrow}
          </p>

          <h1 className="mt-6 text-5xl font-semibold leading-tight text-slate-950 md:text-7xl">
            {title}
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
  <span className="rounded-full bg-[#3E6B63]/10 px-4 py-2 text-sm font-medium text-[#3E6B63]">
    Regulatory-First
  </span>

  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
    Explainable
  </span>

  <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
    Clinical Grade
  </span>
</div>
        </motion.div>
      </Container>
    </section>
  );
}