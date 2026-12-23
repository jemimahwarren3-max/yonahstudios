import { LuxeHero } from "@/components/luxe/hero";
import { LuxeStatement } from "@/components/luxe/statement";
import { LuxeSelectedWork } from "@/components/luxe/selected-work";
import { LuxeServicesIndex } from "@/components/luxe/services-index";
import { LuxeMethod } from "@/components/luxe/method";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <LuxeHero />
      <LuxeStatement />
      <LuxeSelectedWork />
      <LuxeServicesIndex />
      <LuxeMethod />
      <FinalCTA />
    </>
  );
}
