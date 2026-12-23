import type { CSSProperties } from "react";
import Link from "next/link";
import { PieceImage } from "@/components/portfolio/piece-card";
import { portfolio, featuredPieces, type PortfolioPiece } from "@/lib/data/portfolio";

/** Home page opening: the studio line on the left, a slow wall of real work on the right. */
export function PortfolioHero() {
  // Featured pieces first, then the newest of the rest, so the wall stays fresh
  // as new work is added.
  const wall = [
    ...featuredPieces,
    ...portfolio.filter((p) => !p.featured),
  ].slice(0, 18);
  const columns: PortfolioPiece[][] = [[], [], []];
  wall.forEach((p, i) => columns[i % 3].push(p));

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 pt-32 pb-16 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-0">
        {/* Words */}
        <div className="relative z-10 max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Yonah Studios · Zimbabwe &amp; South Africa
          </p>
          <h1 className="mt-6 font-heading text-[clamp(2.75rem,6.5vw,6rem)] leading-[1.02] tracking-[-0.03em] text-foreground">
            Design and social media for brands people choose on sight.
          </h1>
          <p className="mt-6 max-w-md text-[clamp(1.05rem,1.4vw,1.3rem)] leading-relaxed text-muted-foreground">
            We art-direct and run social media for a small number of premium
            brands, with identities and websites to match.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-85"
            >
              See the work →
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-foreground"
            >
              Request a consultation
            </Link>
          </div>
        </div>

        {/* Desktop: three columns drifting upward at different speeds */}
        <div
          aria-hidden
          className="drift-paused relative hidden h-[calc(100svh-5rem)] grid-cols-3 gap-4 self-end overflow-hidden lg:mt-20 lg:grid"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, black 10%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 10%, black 88%, transparent)",
          }}
        >
          {columns.map((col, c) => (
            <div key={c} className={c === 1 ? "-mt-40" : c === 2 ? "-mt-16" : ""}>
              <div
                className="animate-drift-up flex flex-col gap-4"
                style={{ "--drift-duration": `${70 + c * 18}s` } as CSSProperties}
              >
                {[...col, ...col].map((p, i) => (
                  <PieceImage
                    key={`${p.slug}-${i}`}
                    piece={p}
                    sizes="(min-width: 1024px) 16vw, 1px"
                    priority={i < 2}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile and tablet: one row drifting sideways */}
        <div aria-hidden className="-mx-5 overflow-hidden sm:-mx-8 lg:hidden">
          <div
            className="animate-drift-left flex w-max gap-3"
            style={{ "--drift-duration": "55s" } as CSSProperties}
          >
            {[...wall.slice(0, 10), ...wall.slice(0, 10)].map((p, i) => (
              <div key={`${p.slug}-${i}`} className="w-40 shrink-0 sm:w-52">
                <PieceImage piece={p} sizes="(max-width: 640px) 160px, 208px" priority={i < 3} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
