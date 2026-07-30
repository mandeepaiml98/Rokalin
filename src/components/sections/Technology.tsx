"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";

import Container from "../ui/Container";
import SignalCard from "../animations/technology/SignalCard";
import AIFusionCore, { FusionNode } from "../animations/technology/AIFusionCore";
import ConnectorField from "../animations/technology/ConnectorField";
import {
  WearableIcon,
  EMGIcon,
  MRIIcon,
  ClinicalNotesIcon,
} from "../animations/technology/icons";

const inputs = [
  {
    id: "wearables",
    name: "Wearables",
    caption: "Continuous movement monitoring",
    icon: <WearableIcon />,
  },
  {
    id: "emg",
    name: "EMG",
    caption: "Muscle activity signal",
    icon: <EMGIcon />,
  },
  {
    id: "mri",
    name: "MRI",
    caption: "Structural neuroimaging",
    icon: <MRIIcon />,
  },
  {
    id: "notes",
    name: "Clinical Notes",
    caption: "Physician observations",
    icon: <ClinicalNotesIcon />,
  },
];

const fusionNodes: FusionNode[] = [
  { id: "wearables", label: "Wearables", angle: 200 },
  { id: "emg", label: "EMG", angle: 270 },
  { id: "mri", label: "MRI", angle: 340 },
  { id: "notes", label: "Clinical Notes", angle: 70 },
];

const outputs = [
  "Multimodal signals unified",
  "Explainable AI reasoning",
  "Earlier neurological detection",
];

const STEP_MS = 3200;

export default function Technology() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % inputs.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section id="technology" className="overflow-hidden bg-white py-32">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
            The Technology
          </p>

          <h2 className="mt-6 text-5xl font-semibold leading-tight text-slate-950 md:text-6xl">
            From Signals
            <br />
            to Clinical Intelligence.
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Wearables, EMG, imaging and clinical notes rarely speak the same
            language. Rokalin&rsquo;s AI engine fuses them into one
            explainable model of a patient&rsquo;s neurological state.
          </p>
        </div>

        {/* Simplified diagram (mobile / tablet) */}
        <div className="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 lg:hidden">
          <div className="grid w-full grid-cols-2 gap-3">
            {inputs.map((item, i) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-md"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    i === activeIndex
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {item.icon}
                </div>
                <span className="truncate text-sm font-medium text-slate-700">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          <div className="my-2 h-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent" />

          <AIFusionCore
            nodes={fusionNodes}
            activeIndex={activeIndex}
            size={220}
          />

          <div className="my-2 h-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent" />

          <div className="w-full rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white p-6 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              Output
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-900">
              Clinical Intelligence
            </h3>
          </div>
        </div>

        {/* Main diagram (desktop) */}
        <div className="relative mx-auto mt-24 hidden max-w-7xl lg:block">
          <div className="relative mx-auto w-full" style={{ maxWidth: 1148 }}>
            <ConnectorField activeIndex={activeIndex} />

            <div
              className="relative z-10 grid items-center"
              style={{
                gridTemplateColumns:
                  "minmax(240px,300px) minmax(220px,300px) minmax(320px,420px)",
                gap: "clamp(1.5rem, 3vw, 4rem)",
              }}
            >
              {/* LEFT: signal cards */}
              <div className="flex flex-col gap-4">
                {inputs.map((item, i) => (
                  <SignalCard
                    key={item.id}
                    icon={item.icon}
                    label={item.name}
                    caption={item.caption}
                    active={i === activeIndex}
                    index={i}
                  />
                ))}
              </div>

              {/* CENTER: AI fusion core */}
              <div className="flex items-center justify-center">
                <AIFusionCore
                  nodes={fusionNodes}
                  activeIndex={activeIndex}
                  size={300}
                />
              </div>

              {/* RIGHT: clinical intelligence output */}
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-[32px] border border-slate-200/70 bg-white/80 p-10 shadow-[0_30px_80px_rgba(20,27,60,0.10)] backdrop-blur-xl"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
                  Output
                </p>

                <h3 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
                  Clinical
                  <br />
                  Intelligence
                </h3>

                <div className="mt-8 space-y-4">
                  {outputs.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-blue-600"
                      />
                      <span className="text-[15px] text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50/70 p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <ShieldCheck size={16} className="text-slate-500" />
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Every Output, Explainable
                    </p>
                  </div>
                  <p className="text-[15px] font-medium leading-6 text-slate-900">
                    No black-box scores. Each prediction is evidence-backed
                    and traces back to the specific signals behind it, so
                    clinicians see the &ldquo;why,&rdquo; not just the
                    &ldquo;what.&rdquo;
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
