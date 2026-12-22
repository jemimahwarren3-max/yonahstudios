import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { PieceCard } from "@/components/portfolio/piece-card";
import { featuredPieces, portfolio } from "@/lib/data/portfolio";

/** Home page selected work: the featured pieces in an offset three-column layout. */
export function WorkGrid() {
  const pieces = (featuredPieces.length >= 6 ? featuredPieces : portfolio).slice(0, 9);
  const columns = [0, 1, 2].map((c) => pieces.filter((_, i) => i % 3 === c));

  return (
    <section id="work" className="relative py-24 sm:py-36">
      <Container>
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow mb-4 text-muted-foreground">Selected work</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.75rem)] leading-[0.95] tracking-tight text-foreground">
              Work we&apos;re proud of.
            </h2>
          </Reveal>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
          >
            All {portfolio.length} pieces
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {columns.map((col, c) => (
            <div
              key={c}
              className={`flex flex-col gap-10 lg:gap-14 ${
                c === 1 ? "lg:pt-24" : c === 2 ? "hidden lg:flex lg:pt-10" : ""
              }`}
            >
              {col.map((piece, i) => (
                <Reveal key={piece.slug} delay={i * 0.06}>
                  <PieceCard piece={piece} />
                </Reveal>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-foreground"
          >
            View all work →
          </Link>
        </div>
      </Container>
    </section>
  );
}
