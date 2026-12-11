import { CinematicScroll } from "@/components/sections/cinematic-scroll";
import { IntroStatement } from "@/components/sections/intro-statement";
import { WhatWeCreate } from "@/components/sections/what-we-create";
import { WorkGrid } from "@/components/sections/work-grid";
import { Philosophy } from "@/components/sections/philosophy";
import { CreativeProcess } from "@/components/sections/creative-process";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      {/* Section 1: Cinematic opening — 301-frame scroll sequence */}
      <CinematicScroll />

      {/* Section 2: The introduction */}
      <IntroStatement />

      {/* Section 3: What we create — three disciplines */}
      <WhatWeCreate />

      {/* Section 4: Selected work */}
      <WorkGrid />

      {/* Section 5: Our philosophy */}
      <Philosophy />

      {/* Section 6: The process */}
      <CreativeProcess />

      {/* Section 7: Final invitation */}
      <FinalCTA
        heading="Let's make something remarkable."
        text="Have an idea, a business or a brand that deserves a better digital presence? Let's bring it to life."
      />
    </>
  );
}
