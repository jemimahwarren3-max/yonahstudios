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
                Request a consultation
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
            Three websites we have built and launched for clients.
          </p>
        </Reveal>
        <div className="mt-9 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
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
  "cheat-day",
  "burger-vs-pizza",
  "happy-food",
  "cheers-to-us",
  "headphones-on",
  "go-with-the-flow",
);

const socialLevels = [
  {
    name: "Signature",
    forWho: "One venue or product brand",
    items: ["Instagram", "12 art-directed posts and 12 stories a month", "2 Reels from your footage", "A content day each quarter", "Monthly report"],
  },
  {
    name: "Atelier",
    forWho: "Lodges, clinics and restaurants with steady trade",
    items: ["Instagram plus one more platform", "16 posts and 20 stories a month", "4 Reels and a monthly content day", "Paid social management", "Monthly report and call"],
  },
  {
    name: "Flagship",
    forWho: "Brands launching, expanding or with several sites",
    items: ["Up to four platforms", "20 posts and daily weekday stories", "6 Reels, campaign shoots and launches", "Daily community care", "Quarterly strategy session"],
  },
] as const;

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
            Every post is art-directed inside your own visual system and
            approved by you before it goes out. We take a small number of
            monthly clients, so each brand gets the founder's attention.
          </p>
        </Reveal>

        <ShowcaseGrid pieces={socialPieces} />

        <Reveal delay={0.2}>
          <div className="mt-9 sm:mt-12 grid gap-6 sm:grid-cols-3">
            {socialLevels.map((level) => (
              <div key={level.name} className="border border-border bg-background p-5">
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {level.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{level.forWho}</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {level.items.map((x) => (
                    <li key={x}>&bull; {x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Every engagement starts with a Brand Foundation for Social: an audit,
            a visual system, a tone of voice and a 90-day plan. Content days are
            directed by Yonah with a named photographer, quoted separately.
            Proposals are written after a consultation.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
