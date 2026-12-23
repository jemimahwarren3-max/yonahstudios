import Link from "next/link";
import { StudioHero } from "@/components/studio/hero";
import { StudioMarquee } from "@/components/studio/marquee";
import { StudioAbout } from "@/components/studio/about";
import { StudioServices } from "@/components/studio/services";
import { StudioProcess } from "@/components/studio/process";
import { StudioFaq } from "@/components/studio/faq";
import { WorkGrid } from "@/components/studio/work-grid";
import { FinalCTA } from "@/components/sections/final-cta";
import { pick, portfolio } from "@/lib/data/portfolio";

const homeWork = pick(
  "sunbird-cacao",
  "baobab-fizz",
  "victoria-falls",
  "the-rain-remembers",
  "headphones-on",
  "blue-hour-jazz",
  "cheat-day",
  "strings-that-bloom",
);

export default function Home() {
  return (
    <>
      <StudioHero />
      <StudioMarquee />
      <StudioAbout />
      <StudioServices />
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 px-3 pb-20 sm:px-5 sm:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-medium">Selected work</span>
            <h2 id="work-heading" className="mt-6 max-w-2xl text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
              Ideas we brought <span className="text-[var(--pop)]">to life.</span>
            </h2>
          </div>
          <Link href="/work" className="inline-flex rounded-full bg-foreground px-6 py-3 text-[15px] font-semibold text-background hover:opacity-85">
            View all {portfolio.length} pieces
          </Link>
        </div>
        <div className="mt-10">
          <WorkGrid pieces={homeWork} priorityCount={0} />
        </div>
        <p className="mt-10 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Most brands shown are studio concepts, made to show the standard we bring to client work.
        </p>
      </section>
      <StudioProcess />
      <StudioFaq />
      <FinalCTA />
    </>
  );
}
