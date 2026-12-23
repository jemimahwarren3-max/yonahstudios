import type { Metadata } from "next";
import { Compass, Wrench, ShieldCheck, MessagesSquare } from "lucide-react";
import { Container, Eyebrow } from "@/components/site/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { LogoStacked } from "@/components/brand/logo";
import { ButtonLink } from "@/components/site/cta";
import { FinalCTA } from "@/components/sections/final-cta";
import { ParallaxBanner } from "@/components/sections/parallax-banner";
import { site } from "@/lib/site";
import { PieceImage } from "@/components/portfolio/piece-card";
import { getPiece } from "@/lib/data/portfolio";

const aboutPiece = getPiece("sunbird-cacao");

export const metadata: Metadata = {
  title: "About",
  description:
    "Yonah Studios is an independent, founder-led studio in Gweru, Zimbabwe, led by Jemimah Warren. It art-directs and runs social media for a small number of premium brands.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Compass,
    title: "Design with intent",
    text: "Every choice (a colour, a typeface, a layout) should earn its place and serve the business behind it.",
  },
  {
    icon: Wrench,
    title: "Make it useful",
    text: "Beautiful is the baseline. The work also has to be clear, practical and easy for you to run day to day.",
  },
  {
    icon: ShieldCheck,
    title: "Keep it honest",
    text: "Concept work is labelled as concept work, results are reported as they are, and we promise only what we can control.",
  },
  {
    icon: MessagesSquare,
    title: "Stay close",
    text: "Remote doesn't mean distant. Clear, friendly communication from first message to final handover.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-6 sm:pt-44">
        <Container className="max-w-4xl">
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.05] tracking-tight text-charcoal sm:text-7xl">
              A founder-led studio for brands that care how they are seen.
            </h1>
          </Reveal>
        </Container>
      </section>

      <section className="pb-8 pt-4">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <Reveal>
              <p className="font-heading text-2xl font-bold leading-relaxed text-charcoal sm:text-[1.75rem]">
                &ldquo;The best brands are chosen before they are visited. My
                job is to make sure what people see online is as considered as
                what they find when they arrive.&rdquo;
              </p>
              <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                Yonah Studios is led by its founder, Jemimah Warren, who leads
                every engagement personally, from strategy and art direction to
                the final post. Where a project needs photography or film, she
                brings in named partners and says so in the proposal. The studio
                is based in Gweru, Zimbabwe, and works with a small number of
                premium brands across Southern Africa and remotely.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="self-center">
              <div className="border border-border bg-sand/50 px-8 py-16">
                <LogoStacked />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Our craft, in practice</Eyebrow>
              <h2 className="mt-6 text-4xl leading-[1.05] tracking-tight text-charcoal sm:text-5xl">
                Every piece designed to feel like one considered brand.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Sunbird Cacao is one example: hand-painted sunbirds and msasa
                blooms in jewel colours, repeated across a range of wrappers so
                every bar feels like part of the same brand.
              </p>
              <div className="mt-8">
                <ButtonLink href="/work" variant="outline">
                  See more of our work
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              {aboutPiece && (
                <div className="mx-auto max-w-md overflow-hidden">
                  <PieceImage piece={aboutPiece} sizes="(max-width: 1024px) 100vw, 40vw" />
                </div>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      <ParallaxBanner
        eyebrow="Our craft"
        title="Details done well, every time."
      />

      <section className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="bg-charcoal p-8 text-ivory sm:p-14">
              <Eyebrow className="text-ivory/50">How we work</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-3xl leading-[1.05] tracking-tight sm:text-4xl">
                A small client list, by design.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/65">
                Every engagement starts with a consultation and a written
                proposal. We take on a limited number of monthly clients, so
                each brand has one accountable person, a plan for the quarter
                and a direct line to the founder. Most of the work is done
                remotely, with content days on location where they matter.
              </p>
              <p className="mt-6 text-sm text-ivory/45">{site.locations}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>What we value</Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.05] tracking-tight text-charcoal sm:text-5xl">
              The principles behind the work.
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:mt-14 sm:grid-cols-2">
            {principles.map((p) => (
              <StaggerItem key={p.title} className="bg-background p-8">
                <div className="flex h-10 w-10 items-center justify-center bg-terracotta/10 text-terracotta">
                  <p.icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-charcoal">
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
