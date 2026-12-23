import { PortfolioHero } from "@/components/sections/portfolio-hero";
import { IntroStatement } from "@/components/sections/intro-statement";
import { WhatWeCreate } from "@/components/sections/what-we-create";
import { WorkGrid } from "@/components/sections/work-grid";
import { Philosophy } from "@/components/sections/philosophy";
import { CreativeProcess } from "@/components/sections/creative-process";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      {/* Section 1: Opening, with a slow wall of portfolio work */}
      <PortfolioHero />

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
        heading="Accepting a limited number of clients for 2027."
        text="Tell us about your brand and where it is going. Every engagement starts with a consultation and a written proposal."
      />
    </>
  );
}
