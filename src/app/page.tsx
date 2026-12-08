import { HomeHero } from "@/components/sections/home-hero";
import { WorkGrid } from "@/components/sections/work-grid";
import { DisciplinesAccordion } from "@/components/sections/disciplines-accordion";
import { Philosophy } from "@/components/sections/philosophy";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <HomeHero />
      <WorkGrid />
      <DisciplinesAccordion />
      <Philosophy />
      <FinalCTA />
    </>
  );
}
