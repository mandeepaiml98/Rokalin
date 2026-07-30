"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-40">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3E6B63]/10 blur-[150px]" />
      </div>

      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mx-auto max-w-5xl text-center"
        >

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#3E6B63]">
            Talk to us
          </p>

          <h2 className="mt-8 text-5xl font-semibold leading-tight text-slate-950 md:text-7xl">
            AI that earns its place
            <br />
            in the rooms where the
            <br />
            stakes are highest.
          </h2>

          <p className="mx-auto mt-10 max-w-3xl text-xl leading-9 text-slate-600">
            If you work in pharma, a public body, the NHS, a local authority
            or academia and want AI you can explain to the people it affects,
            we&apos;d like to hear from you.
          </p>

          <div className="mt-14 flex flex-wrap justify-center gap-5">

            <Button
              href="/solutions"
              variant="secondary"
            >
              Explore Products
            </Button>
            <Button href="/contact">
              Contact Us
            </Button>
          </div>

        </motion.div>

      </Container>

    </section>
  );
}