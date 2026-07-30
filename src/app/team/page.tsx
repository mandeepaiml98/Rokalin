import TeamHero from "./TeamHero";
import Leadership from "./Leadership";
import Advisors from "./Advisors";
import CoreLeadership from "./CoreLeadership";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team",
  description:
    "A team spanning clinical credibility, regulatory depth, commercial experience and hardware.",
};

export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <Leadership />
      <CoreLeadership />
      <Advisors />
    </>
  );
}
