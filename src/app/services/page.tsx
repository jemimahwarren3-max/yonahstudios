import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/site/cta";
import { PieceImage } from "@/components/portfolio/piece-card";
import { getPiece, pick, type PortfolioPiece } from "@/lib/data/portfolio";
import { ProcessSection } from "@/components/sections/process";
import { FinalCTA } from "@/components/sections/final-cta";
import { services } from "@/lib/data/services";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brand, Web, Ads & Social Media Services",
  description:
    "Brand strategy, website design, SEO, paid advertising, social media management and content creation for growing businesses in Zimbabwe, South Africa and worldwide.",
  alternates: { canonical: "/services" },
};

/** Portfolio piece shown beside each service. Branding shows a set of four. */
const serviceVisual: Record<string, string> = {
  web: "stone-and-sky",
  seo: "pick-your-mood",
  ads: "fly-into-bloom",
  social: "crumb-bakery",
  content: "indigo",
  uiux: "sprout-app",
};

const brandingSet = pick("kopje-coffee", "sunbird-cacao", "marula-gold", "msasa-skincare");

const heroPieces: { piece: PortfolioPiece; rotate: number }[] = pick(
  "stone-and-sky",
  "sunbird-cacao",
  "fly-into-bloom",
).map((piece, i) => ({ piece, rotate: [-4, 3, -2][i] }));

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-20">
        <Container>
          <Reveal className="max-w-4xl">
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-6 text-5xl leading-[1.05] tracking-tight text-charcoal sm:text-7xl">
              Brand, web, ads and social media for growing businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              We start by studying your business, your customers and your
              competitors. Then we build your brand, website and marketing
              around what we learn. Based in Zimbabwe, working with clients
              in Zimbabwe, South Africa and worldwide, remotely.
            </p>
            <div className="mt-9">
              <ButtonLink href={whatsappLink()} external>
                Start a project
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-5 sm:mt-14 sm:gap-8">
            {heroPieces.map((h, i) => (
              <Reveal key={h.piece.slug} delay={i * 0.1}>
                <Link
                  href={`/work/${h.piece.slug}`}
                  className="block shadow-[0_30px_60px_-30px_rgba(20,20,19,0.45)] transition-transform duration-500 hover:scale-[1.03]"
                  style={{ transform: `rotate(${h.rotate}deg)` }}
                >
                  <PieceImage piece={h.piece} sizes="33vw" priority />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-20">
        <Container>
          <div className="space-y-14 sm:space-y-20">
            {services.map((service, i) => {
              const piece = getPiece(serviceVisual[service.slug] ?? "");
              const reversed = i % 2 === 1;
              return (
                <Reveal key={service.slug}>
                  <div
                    className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <span
                        className="font-heading text-2xl font-bold"
                        style={{ color: service.accent }}
                      >
                        {service.number}
                      </span>
                      <h2 className="mt-3 text-3xl tracking-tight text-charcoal sm:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {service.deliverables.map((d) => (
                          <li
                            key={d}
                            className="border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.04em] text-charcoal"
                      >
                        Explore this service
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </div>
                    <div>
                      {service.slug === "branding" ? (
                        <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
                          {brandingSet.map((p) => (
                            <Link key={p.slug} href={`/work/${p.slug}`} className="block overflow-hidden">
                              <PieceImage
                                piece={p}
                                sizes="(max-width: 1024px) 50vw, 25vw"
                                className="transition-transform duration-700 hover:scale-[1.04]"
                              />
                            </Link>
                          ))}
                        </div>
                      ) : piece ? (
                        <Link href={`/work/${piece.slug}`} className="mx-auto block max-w-md overflow-hidden">
                          <PieceImage
                            piece={piece}
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="transition-transform duration-700 hover:scale-[1.03]"
                          />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <ProcessSection />
      <FinalCTA
        heading="Your business deserves to be seen differently."
        text="Tell us about your business and what you want to achieve. We'll put together a clear, honest quote."
      />
    </>
  );
}
