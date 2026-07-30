"use client";

import TeamProfile from "@/components/ui/TeamProfile";

const LEADERSHIP_MEMBERS = [
  {
    image: "/team/richard.png",
    name: "Richard Kossælsen S.",
    role: "Founder & CEO",
    intro: "Three-time founder trained at Oxford and Imperial College, with work spanning computational systems biology, nanotechnology and computational psychometrics. Background in clinical trials, medical statistics and pharma innovation, plus academic and NHS experience. Published in The Lancet Oncology and Annals of Oncology.",
    highlights: [
      "Published Research",
      "3× Founder",
      "Clinical Trials",
      "NHS",
      "Pharma Innovation",
    ],
    credentials: [
      "MSc",
      "Oxford",
      "Imperial College London",
    ],
  },
  {
    image: "/team/sean.png",
    name: "Sean Gilmour",
    role: "Chief Technology Officer",
    intro: "Technical leader with more than 30 years across AI research, medical devices and regulatory compliance. Has scaled startups and led global product launches, built AI for ECG pathology detection and IoT, and set ISO 27001, SOC 2 and IVD strategies. Designed products for Intel and NASA, with multiple Innovate UK grants.",
    reverse: true,
    highlights: [
      "30+ Years",
      "Designed products for NASA and Intel",
      "Medical AI",
      "ISO27001",
      "SOC2",
    ],
    credentials: [
      "Analog Devices",
      "Intel",
      "NASA",
      "Innovate UK",
    ],
  },
  {
    image: "/team/chaitanya.png",
    name: "Dr. Chaitanya Dev Pannu",
    role: "Chief Medical Officer",
    intro: "Spine surgeon with 21+ years, trained at AIIMS New Delhi. Secured FDA and CE approvals for three medical devices, including the 510(k) clearance of Exofin Fusion. Implemented ISO 13485 quality systems and led MedTech work across more than 30 countries.",
    highlights: [
      "21+ Years",
      "FDA",
      "CE",
      "510(k)",
      "30+ Countries",
    ],
    credentials: [
      "AIIMS New Delhi",
      "MD",
      "MBA",
    ],
  },
];

export default function Leadership() {
  return (
    <>
      {LEADERSHIP_MEMBERS.map((member) => (
        <TeamProfile
          key={member.name}
          image={member.image}
          name={member.name}
          role={member.role}
          intro={member.intro}
          reverse={member.reverse}
          highlights={member.highlights}
          credentials={member.credentials}
        />
      ))}
    </>
  );
}