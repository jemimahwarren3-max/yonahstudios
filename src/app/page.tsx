import { StudioIntro } from "@/components/studio/intro";
import { WorkGrid } from "@/components/studio/work-grid";
import { StudioDisciplines } from "@/components/studio/disciplines";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <StudioIntro />
      <section id="work" aria-label="Work" className="scroll-mt-20 px-3 pb-20 sm:px-5 sm:pb-28">
        <WorkGrid />
        <p className="mt-12 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Most brands shown are studio concepts, made to show the standard we bring to client work.
        </p>
      </section>
      <StudioDisciplines />
      <FinalCTA />
    </>
  );
}
