"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";

const timeline = [
  {
    year: "2025",
    title: "The Idea",
    text: "Rokalin began with one question: why can't the sectors that carry the most responsibility use AI with confidence instead of caution?",
  },
  {
    year: "Research",
    title: "Understanding the Challenge",
    text: "We studied clinical workflows, regulatory frameworks and the data pharma, public bodies and schools already hold, to find where provenance-first AI could actually be trusted.",
  },
  {
    year: "Platform",
    title: "Building Rokalin",
    text: "One compliance-native cloud that turns fragmented, regulated data into evidence that arrives ready for the standards its field already requires.",
  },
  {
    year: "Future",
    title: "Beyond Pharma",
    text: "Pharma sets the hardest compliance bar, so we built there first. Government, local authorities, universities and the NHS all run on that same proven foundation.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F5F3F0] py-36"
    >
      <Container>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            About Rokalin
          </p>

          <h2 className="mt-6 text-5xl font-semibold text-slate-950">
            Building the case for
            <br />
            AI that shows its working.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            We believe AI should empower the people carrying the
            responsibility, clinicians, regulators and caseworkers alike,
            not replace their judgement.
          </p>
        </motion.div>

        <div className="mx-auto mt-24 max-w-4xl">

          {timeline.map((item,index)=>(

            <motion.div
              key={item.year}
              initial={{opacity:0,x:-40}}
              whileInView={{opacity:1,x:0}}
              viewport={{once:true}}
              transition={{
                duration:.6,
                delay:index*.12
              }}
              className="relative border-l-2 border-[#3E6B63]/30 pl-12 pb-16 last:pb-0"
            >

              <div className="absolute -left-[10px] top-1 h-5 w-5 rounded-full bg-[#3E6B63]"/>

              <p className="font-semibold uppercase tracking-wider text-[#3E6B63]">
                {item.year}
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {item.text}
              </p>

            </motion.div>

          ))}

        </div>

      </Container>
    </section>
  );
}