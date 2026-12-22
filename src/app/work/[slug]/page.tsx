import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/site/cta";
import { PieceCard, PieceImage } from "@/components/portfolio/piece-card";
import { FinalCTA } from "@/components/sections/final-cta";
import { portfolio, getPiece, pieceImage } from "@/lib/data/portfolio";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return { title: "Work not found" };
  return {
    title: `${piece.title} · ${piece.category}`,
    description: piece.note,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { images: [pieceImage(piece)] },
  };
}

export default async function PiecePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();

  const index = portfolio.findIndex((p) => p.slug === slug);
  const next = portfolio[(index + 1) % portfolio.length];
  const related = portfolio
    .filter((p) => p.category === piece.category && p.slug !== piece.slug)
    .slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
        <Container size="wide">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            All work
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <Reveal>
              <div className="overflow-hidden bg-muted">
                <PieceImage piece={piece} sizes="(max-width: 1024px) 100vw, 55vw" priority />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:sticky lg:top-32 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {piece.category} · {piece.client ? "Client work" : "Studio concept"}
              </p>
              <h1 className="mt-5 font-heading text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-foreground">
                {piece.title}
              </h1>
              <p className="mt-3 text-muted-foreground">{piece.brand}</p>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-foreground/80">
                {piece.note}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={whatsappLink()} external>
                  Want something like this?
                </ButtonLink>
                <ButtonLink href="/work" variant="outline">
                  More work
                </ButtonLink>
              </div>

              <Link
                href={`/work/${next.slug}`}
                className="group mt-14 block border-t border-border pt-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Next piece
                </p>
                <p className="mt-2 font-heading text-3xl tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {next.title} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </p>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border py-16 sm:py-24">
          <Container size="wide">
            <p className="eyebrow text-muted-foreground">More {piece.category.toLowerCase()}</p>
            <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PieceCard key={p.slug} piece={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
