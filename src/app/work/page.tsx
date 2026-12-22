import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/motion/reveal";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { FinalCTA } from "@/components/sections/final-cta";
import { portfolio } from "@/lib/data/portfolio";
import { liveProjects } from "@/lib/data/work";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Identity, packaging, campaigns, editorial and digital design by Yonah Studios, plus the live websites we have built for clients.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Our work · ${portfolio.length} pieces`}
        title="Design that makes people stop and look."
        intro="Identity and packaging, campaigns, editorial, posters and digital work. Most brands shown are original studio concepts, made to show what we can do for yours."
      />

      <section className="py-12 sm:py-16">
        <Container size="wide">
          <PortfolioGallery />
        </Container>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <Container size="wide">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-muted-foreground">Live websites</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,4vw,3.25rem)] leading-[1] tracking-tight text-foreground">
              Websites we have built and launched.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {liveProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden border border-border bg-muted">
                    <Image
                      src={p.image}
                      alt={`${p.name} website`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-xl text-foreground group-hover:text-accent">
                      {p.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      Visit site ↗
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{p.sector}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA
        heading="Like what you see? Let's make yours."
        text="Whether it's a brand-new identity, packaging, a campaign or a website, we'll design it around your business."
      />
    </>
  );
}
