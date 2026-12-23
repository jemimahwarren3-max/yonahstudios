import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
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
    "Social media direction, brand identity, websites, search and paid social for premium brands in Zimbabwe, South Africa and remotely.",
  alternates: { canonical: "/services" },
};

/** Portfolio piece shown beside each service. Branding shows a set of four. */
const serviceVisual: Record<string, string> = {
  web: "last-lantern",
  seo: "headphones-on",
  ads: "outrun",
  social: "cheat-day",
  content: "cheers-to-us",
  uiux: "blue-hour-jazz",
};

const brandingSet = pick("sunbird-cacao", "baobab-fizz", "medusa-fragrance", "victoria-falls");

const heroPieces: PortfolioPiece[] = pick("sunbird-cacao", "last-lantern", "outrun");

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={<>Brand, social and web for brands <em className="italic text-accent">worth choosing.</em></>}
        intro="We study your business, your guests and your competitors first, then build your brand, feed and website around what we learn. Every engagement starts with a consultation."
      >
        <div className="mt-10">
          <ButtonLink href="/contact">Request a consultation</ButtonLink>
        </div>
      </PageHeader>

      <section className="pb-8">
        <Container size="wide">
          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            {heroPieces.map((piece, i) => (
              <Reveal key={piece.slug} delay={i * 0.1} className={i === 1 ? "sm:mt-16" : ""}>
                <Link href={`/work/${piece.slug}`} className="group block overflow-hidden">
                  <PieceImage
                    piece={piece}
                    sizes="33vw"
                    priority
                    className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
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
                      <span className="label text-accent">{service.number}</span>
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
      <FinalCTA />
    </>
  );
}
