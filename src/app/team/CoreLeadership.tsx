"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";

const members = [
  {
    image: "/team/ritesh.png",
    name: "Ritesh Sinha",
    role: "Chief Commercial Officer",
    bio: "Techno-commercial leader with 21+ years across semiconductors, automotive, IoT, mobile and healthcare. Launched a Samsung healthcare spinoff adopted by hospitals in India and South Korea, and led the launch of a 4G handset with Reliance Jio. MBA from IIM Kozhikode.",
    highlights: [
      "Samsung",
      "Intel",
      "IIM Kozhikode",
    ],
  },

  {
    image: "/team/mandeep.png",
    name: "Mandeep Chakma",
    role: "Head of Product",
    bio: "More than four years in AI strategy and consulting, having led digital-transformation work at TCS across BFSI and emerging markets. Translates business problems into AI-native products, with an MBA from IIM Calcutta and an engineering background.",
    highlights: [
      "TCS",
      "IIM Calcutta",
    ],
  },

  {
    image: "/team/michael.png",
    name: "Michael Devaney",
    role: "Head of Manufacturing",
    bio: "Senior manufacturing engineer with 10 years across startups and scaleups. Led genomics and medical-device production at Oxford Nanopore, driving step-changes in throughput and process maturity, with further experience in automotive, motorsport and heavy-industrial critical-safety programmes.",
    highlights: [
      "Oxford Nanopore",
    ],
  },

  {
    image: "/team/aakarsh.png",
    name: "Aakarsh",
    role: "Hardware Engineer",
    bio: "Specialist in hardware-driven system design, precision control and embedded implementation. Led development of an enhanced pacemaker at IIT Jammu and holds a patent and research publications. Currently pursuing an MSc in Robotics and Automation at King's College London.",
    highlights: [
      "IIT Jammu",
      "King's College London",
    ],
  },
];

export default function CoreLeadership() {
  return (
    <section className="bg-[#F5F3F0] py-32">
      <Container>

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            Core Leadership
          </p>

          <h2 className="mt-6 text-5xl font-semibold">
            Expertise across every discipline.
          </h2>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {members.map((member) => (

            <div
              key={member.name}
              className="rounded-[32px] border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
            >

              <Image
                src={member.image}
                alt={member.name}
                width={90}
                height={90}
                className="rounded-full object-cover"
              />

              <p className="mt-6 text-sm uppercase tracking-[0.25em] text-[#3E6B63]">
                {member.role}
              </p>

              <h3 className="mt-3 text-3xl font-semibold">
                {member.name}
              </h3>

              <p className="mt-4 leading-6 text-slate-600">
                {member.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {member.highlights.map((tag) => (

                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm"
                  >
                    {tag}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}