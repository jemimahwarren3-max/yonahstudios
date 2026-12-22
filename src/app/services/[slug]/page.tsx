import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/site/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/site/cta";
import { PieceCard, PieceImage } from "@/components/portfolio/piece-card";
import { FinalCTA } from "@/components/sections/final-cta";
import { services } from "@/lib/data/services";
import { pricingGroups, inclusions } from "@/lib/data/pricing";
import { getPiece, pick, piecesIn, type PortfolioPiece } from "@/lib/data/portfolio";
import { liveProjects } from "@/lib/data/work";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const pricing = pricingGroups.find((g) => g.slug === slug);

  return (
    <>
      <section className="pt-36 pb-10 sm:pt-44">
        <Container>
          <Reveal className="max-w-3xl">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-charcoal"
            >
              <span className="transition-transform group-hover:-translate-x-1">←</span>
              All services
            </Link>
            <p className="mt-8 font-heading text-3xl font-bold" style={{ color: service.accent }}>
              {service.number}
            </p>
            <h1 className="mt-3 text-5xl leading-[1.05] tracking-tight text-charcoal sm:text-7xl">
              {service.title}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={whatsappLink()} external>
                Start a project
              </ButtonLink>
              <ButtonLink href="/pricing" variant="outline">
                See pricing
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Deliverables */}
      <section className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <Eyebrow>What you can receive</Eyebrow>
          </Reveal>
          <Stagger className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d) => (
              <StaggerItem key={d} className="flex items-center gap-3 bg-background p-6">
                <span
                  className="h-1.5 w-1.5 shrink-0"
                  style={{ background: service.accent }}
                />
                <span className="text-charcoal">{d}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Service-specific showcase */}
      {slug === "web" && <WebShowcase />}
      {slug === "branding" && <BrandingShowcase />}
      {slug === "social" && <SocialShowcase />}

      {/* Pricing teaser */}
      {pricing && (
        <section className="py-12 sm:py-16">
          <Container>
            <Reveal>
              <div className="border border-border bg-sand/50 p-8 sm:p-12">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <Eyebrow>Pricing</Eyebrow>
                    <h2 className="mt-4 text-3xl tracking-tight text-charcoal">
                      {pricing.title}
                    </h2>
                  </div>
                  <ButtonLink href="/pricing" variant="outline">
                    Full pricing
                  </ButtonLink>
                </div>
                <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {pricing.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3"
                    >
                      <dt className="text-charcoal">{item.name}</dt>
                      <dd className="font-heading text-lg text-charcoal">
                        {item.price}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <FinalCTA />
    </>
  );
}

/* ---- Service-specific showcases ---- */

function WebShowcase() {
  const stone = getPiece("stone-and-sky");
  return (
    <section className="bg-sand/60 py-14 sm:py-20">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Websites</Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.05] tracking-tight text-charcoal">
            Sites that look as good as the business behind them.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A lodge concept and three websites we have built and launched for
            clients.
          </p>
        </Reveal>
        <div className="mt-9 grid gap-8 sm:mt-12 sm:grid-cols-2">
          {stone && (
            <Reveal className="sm:row-span-2">
              <Link href={`/work/${stone.slug}`} className="group block">
                <div className="overflow-hidden">
                  <PieceImage
                    piece={stone}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 font-heading text-xl text-charcoal">{stone.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{stone.note}</p>
              </Link>
            </Reveal>
          )}
          {liveProjects.map((site, i) => (
            <Reveal key={site.slug} delay={(i + 1) * 0.05}>
              <a href={site.url} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[16/10] overflow-hidden border border-border bg-background">
                  <Image
                    src={site.image}
                    alt={`${site.name} website`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 font-heading text-xl text-charcoal">{site.name} ↗</h3>
                <p className="mt-1 text-sm text-muted-foreground">{site.sector}</p>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="border border-border bg-background p-5 text-sm text-muted-foreground">
            Domain registration, hosting and any third-party services are
            charged separately, and quoted clearly before we begin.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

function ShowcaseGrid({ pieces }: { pieces: PortfolioPiece[] }) {
  return (
    <div className="mt-9 grid grid-cols-2 gap-5 sm:mt-12 lg:grid-cols-3 lg:gap-8">
      {pieces.map((p, i) => (
        <Reveal key={p.slug} delay={i * 0.05}>
          <PieceCard piece={p} sizes="(max-width: 1024px) 50vw, 33vw" />
        </Reveal>
      ))}
    </div>
  );
}

function BrandingShowcase() {
  return (
    <section className="bg-sand/60 py-14 sm:py-20">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Identity &amp; packaging</Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.05] tracking-tight text-charcoal">
            From a name to a complete identity.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A logo is just the start. We build the full world around it: colour,
            type, packaging, print and social, so everything feels like one
            considered brand.
          </p>
        </Reveal>
        <ShowcaseGrid pieces={piecesIn("Identity & Packaging").slice(0, 6)} />
      </Container>
    </section>
  );
}

const socialPieces = pick(
  "crumb-bakery",
  "melt-season",
  "pick-your-mood",
  "sweet-escape",
  "pop-the-next-chapter",
  "burger-vs-pizza",
);

function SocialShowcase() {
  return (
    <section className="bg-sand/60 py-14 sm:py-20">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Coordinated campaigns</Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.05] tracking-tight text-charcoal">
            A feed that looks like a brand.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We design coordinated monthly content: grids, stories and reel
            covers, so your social presence looks consistent and intentional,
            whatever the business.
          </p>
        </Reveal>

        <ShowcaseGrid pieces={socialPieces} />

        <Reveal delay={0.2}>
          <div className="mt-9 sm:mt-12 grid gap-6 sm:grid-cols-2">
            <div className="border border-border bg-background p-5">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                {inclusions.contentCreation.title}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {inclusions.contentCreation.items.map((x) => (
                  <li key={x}>&bull; {x}</li>
                ))}
              </ul>
            </div>
            <div className="border border-border bg-background p-5">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                {inclusions.fullManagement.title}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {inclusions.fullManagement.items.map((x) => (
                  <li key={x}>&bull; {x}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            You supply photos and raw footage digitally. We don't include
            physical filming or photography sessions.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
