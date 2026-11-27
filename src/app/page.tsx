import { HomeHero } from "@/components/sections/home-hero";
import { ScrollShowcase } from "@/components/sections/scroll-showcase";
import { Capabilities } from "@/components/sections/capabilities";
import { Philosophy } from "@/components/sections/philosophy";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <HomeHero />
      <ScrollShowcase id="work" />
      <Capabilities />
      <Philosophy />
      <FinalCTA />
    </>
  );
}
