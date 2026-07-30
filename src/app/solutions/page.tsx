import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import CTA from "@/components/sections/CTA";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Rokalin's regulated-intelligence solutions turn fragmented clinical, educational and care data into explainable, auditable evidence.",
};

const solutions = [
  {
    slug: "kinsa",
    name: "KINSA",
    tagline: "Clinical Intelligence",
    description:
      "Early neurological disease detection and monitoring, starting with Parkinson's.",
  },
  {
    slug: "trace",
    name: "TRACE",
    tagline: "Explainable Evidence",
    description:
      "A reasoning layer over the evidence local authorities and schools already gather.",
  },
  {
    slug: "matrix-kg",
    name: "MATRiX-KG",
    tagline: "Foundational Intelligence",
    description:
      "Biomedical knowledge-graph reasoning for pharma, CROs and biotech.",
  },
  {
    slug: "care-navigator",
    name: "CareNavigator",
    tagline: "Care Coordination",
    description:
      "The whole neurology journey coordinated around one patient-owned record, with KINSA inside.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="One engine, packaged for the work"
        description="The same reasoning core serves very different people. Each product runs on it, shaped by the data, the regulator and the outcome that matters in its field."
      />

      <section className="py-28">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {solutions.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group rounded-[32px] border border-slate-200 bg-white p-12 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
                  {s.tagline}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <h2 className="text-4xl font-semibold text-slate-950">
                    {s.name}
                  </h2>
                  <ArrowUpRight className="h-6 w-6 text-slate-400 transition group-hover:text-slate-950" />
                </div>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  {s.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
