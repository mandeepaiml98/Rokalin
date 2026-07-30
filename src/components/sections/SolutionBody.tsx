"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import {
  Activity,
  ClipboardCheck,
  HeartHandshake,
  Network,
  type LucideIcon,
} from "lucide-react";

type Stat = {
  value: string;
  label: string;
};

type SolutionBodyIconName =
  | "activity"
  | "heart-handshake"
  | "clipboard-check"
  | "network";

const iconMap: Record<SolutionBodyIconName, LucideIcon> = {
  activity: Activity,
  "heart-handshake": HeartHandshake,
  "clipboard-check": ClipboardCheck,
  network: Network,
};

type SolutionBodyProps = {
  eyebrow: string;
  problemTitle: string;
  problemBody: string;
  stats?: Stat[];
  whoTitle: string;
  whoBody: string;
  howTitle: string;
  howBody: string;
  howPoints: string[];
  whyTitle: string;
  whyBody: string;
  iconName?: SolutionBodyIconName;
  accent?: string;
};

export default function SolutionBody({
  eyebrow,
  problemTitle,
  problemBody,
  stats,
  whoTitle,
  whoBody,
  howTitle,
  howBody,
  howPoints,
  whyTitle,
  whyBody,
  iconName = "activity",
  accent = "#3E6B63",
}: SolutionBodyProps) {
  const Icon = iconMap[iconName];

  return (
    <>
      {/* Problem */}
      <section className="py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <p
              className="text-sm font-semibold uppercase tracking-[0.3em]"
              style={{ color: accent }}
            >
              {eyebrow} · The Problem
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
              {problemTitle}
            </h2>
            <p className="mt-8 text-lg leading-9 text-slate-600">
              {problemBody}
            </p>
          </motion.div>

          {stats && (
            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-[28px] border border-slate-200 bg-[#FAFBFC] p-8"
                >
                  <p className="text-4xl font-semibold text-slate-950">
                    {s.value}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Who */}
      <section className="py-20 bg-[#EEF1F6]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Who It's For
              </p>
              <h3 className="mt-5 text-3xl font-semibold text-slate-950 md:text-4xl">
                {whoTitle}
              </h3>
            </div>
            <p className="text-lg leading-9 text-slate-600">{whoBody}</p>
          </div>
        </Container>
      </section>

      {/* How */}
      <section className="py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            <div>
              <p
                className="text-sm font-semibold uppercase tracking-[0.3em]"
                style={{ color: accent }}
              >
                How Rokalin Helps
              </p>
              <h3 className="mt-5 text-3xl font-semibold text-slate-950 md:text-4xl">
                {howTitle}
              </h3>
              <p className="mt-6 text-lg leading-9 text-slate-600">
                {howBody}
              </p>
            </div>

            <ul className="flex flex-col gap-5">
              {howPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-4 rounded-[24px] border border-slate-200 bg-white p-6"
                >
                  <Icon className="mt-1 h-5 w-5 shrink-0" style={{ color: accent }} />
                  <span className="leading-7 text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Why different */}
      <section className="py-24 bg-[#0A1628] text-white">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E8927C]">
              Why Rokalin Is Different
            </p>
            <h3 className="mt-5 text-3xl font-semibold md:text-4xl">
              {whyTitle}
            </h3>
            <p className="mt-6 text-lg leading-9 text-slate-300">{whyBody}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
