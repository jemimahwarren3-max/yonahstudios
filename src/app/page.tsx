import { CinematicScroll } from "@/components/sections/cinematic-scroll";
import { WorkGrid } from "@/components/sections/work-grid";
import { DisciplinesAccordion } from "@/components/sections/disciplines-accordion";
import { Philosophy } from "@/components/sections/philosophy";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <CinematicScroll />
      <WorkGrid />
      <DisciplinesAccordion />
      <Philosophy />
      <FinalCTA />
    </>
  );
}
