"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFBFC]">

      {/* Soft radial light */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(62,107,99,0.07),transparent_60%)]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0A1628 1px,transparent 1px),linear-gradient(to bottom,#0A1628 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3E6B63]/10 blur-[120px]" />

      <Container>
        <div className="relative flex min-h-[100svh] flex-col items-center justify-center pt-36 pb-20 text-center">

          {/* CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="mx-auto max-w-5xl"
          >

            {/* Badge */}

            <div className="inline-flex items-center rounded-full border border-[#3E6B63]/25 bg-[#3E6B63]/[0.06] px-5 py-2">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[#3E6B63]">
REGULATORY-FIRST PROVENANCE AI
              </span>
            </div>

            {/* Heading */}

            <h1 className="mt-8 text-[clamp(4rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.06em] text-slate-950">
              The AI company
              <br />
              for regulated data
            </h1>

            {/* Description */}

            <p className="mx-auto mt-10 max-w-3xl text-xl leading-9 text-slate-600">
              We turn sensor, clinical and unstructured data into AI that
              holds up under scrutiny, with the evidence trail built in from
              the first line of code.
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-sm font-medium uppercase tracking-[0.08em] text-[#3E6B63]">
              Provenance on every output · Audit-ready to 21 CFR Part 11 &amp; GxP · For pharma, public sector, NHS
            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap justify-center gap-5">

              <Button href="/platform">
                Explore Platform
              </Button>

              <Button
                href="/solutions"
                variant="secondary"
              >
                View Solutions
              </Button>

            </div>

          </motion.div>

          {/* Scroll */}

          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mt-12 text-center text-slate-400"
          >
            <p className="text-xs uppercase tracking-[0.35em]">
              Discover More
            </p>

            <div className="mt-2 text-2xl">
              ↓
            </div>

          </motion.div>

        </div>
      </Container>

    </section>
  );
}