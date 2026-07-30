"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import {
  Stethoscope,
  Microscope,
  Building2,
} from "lucide-react";

const applications = [
  {
    icon: Stethoscope,
    title: "Clinicians",
    description:
      "See disease change earlier and act on evidence that's explainable, auditable and ready to stand behind.",
  },
  {
    icon: Microscope,
    title: "Researchers & Pharma",
    description:
      "Reason across cross-modal cohorts and assemble real-world evidence in a form that's ready for submission.",
  },
  {
    icon: Building2,
    title: "Public Sector & NHS",
    description:
      "Bring auditable, provenance-tracked AI into settings where every decision has to be explained to the person it affects.",
  },
];

export default function Applications() {
  return (
    <section id="applications" className="py-36 bg-[#EEF1F6]">
      <Container>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            Applications
          </p>

          <h2 className="mt-6 text-5xl font-semibold text-slate-950">
            Built for the people
            <br />
            who carry the responsibility.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Rokalin gives clinicians, researchers and the institutions behind
            them one platform that reasons over their evidence and stands up
            to the standards they already answer to.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            The same reasoning core serves very different people. Each
            product runs on it, shaped by the data, the regulator and the
            outcome that matters in its field.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {applications.map((item,index)=>{

            const Icon=item.icon;

            return(

              <motion.div
              key={item.title}
              initial={{opacity:0,y:40}}
              whileInView={{opacity:1,y:0}}
              transition={{
                duration:.6,
                delay:index*.15
              }}
              viewport={{once:true}}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-white/60 p-10 hover:shadow-xl transition-all duration-300"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3E6B63]/10">
                  <Icon className="h-8 w-8 text-[#3E6B63]"/>
                </div>

                <h3 className="mt-8 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {item.description}
                </p>

              </motion.div>

            )

          })}

        </div>

      </Container>
    </section>
  );
}