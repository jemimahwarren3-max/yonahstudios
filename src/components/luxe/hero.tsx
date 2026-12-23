import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { getPiece, pieceImage } from "@/lib/data/portfolio";

const disciplines = [
  { n: "01", title: "Social Media Direction", href: "/services/social" },
  { n: "02", title: "Brand Identity", href: "/services/branding" },
  { n: "03", title: "Digital Experiences", href: "/services/web" },
];

/** Home opening: editorial headline, one arched plate, a quiet index of disciplines. */
export function LuxeHero() {
  const plate = getPiece("medusa-fragrance") ?? getPiece("sunbird-cacao");

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top index line */}
        <div
          className="fade-up flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-border pb-5 text-muted-foreground"
          style={{ "--fade-delay": "100ms" } as CSSProperties}
        >
          <span className="label">Independent studio</span>
          <span className="label">Gweru, Zimbabwe</span>
          <span className="label">South Africa and remote</span>
          <span className="label ml-auto text-accent">Accepting clients for 2027</span>
        </div>

        <div className="grid gap-12 pb-16 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
          {/* Words */}
          <div className="lg:col-span-7 lg:pt-6">
            <h1 className="font-heading text-[clamp(3rem,7.4vw,7.75rem)] leading-[0.96] tracking-[-0.035em] text-foreground">
              <span className="line-mask"><span style={{ "--line-delay": "150ms" } as CSSProperties}>Design and social</span></span>
              <span className="line-mask"><span style={{ "--line-delay": "260ms" } as CSSProperties}>media for brands</span></span>
              <span className="line-mask"><span style={{ "--line-delay": "370ms" } as CSSProperties}>people choose</span></span>
              <span className="line-mask"><span style={{ "--line-delay": "480ms" } as CSSProperties}><em className="italic text-accent">on sight.</em></span></span>
            </h1>

            <div
              className="fade-up mt-10 grid gap-8 sm:grid-cols-[minmax(0,26rem)_auto] sm:items-end"
              style={{ "--fade-delay": "700ms" } as CSSProperties}
            >
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg">
                We art-direct and run social media for a small number of premium
                brands, with identities and websites to match.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-background transition-colors duration-300 hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Request a consultation
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="/work"
                  className="label border-b border-foreground/30 pb-1 text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  See the work
                </Link>
              </div>
            </div>
          </div>

          {/* Plate */}
          {plate && (
            <figure className="lg:col-span-4 lg:col-start-9">
              <Link href={`/work/${plate.slug}`} className="group block">
                <div className="arch relative mx-auto aspect-[3/4] w-full max-w-[26rem] overflow-hidden bg-muted lg:max-w-none">
                  <Image
                    src={pieceImage(plate)}
                    alt={`${plate.title}, ${plate.category.toLowerCase()} by Yonah Studios`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 30vw"
                    className="settle-in object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
              <figcaption className="mx-auto mt-5 flex max-w-[26rem] items-baseline justify-between gap-4 border-t border-border pt-4 text-muted-foreground lg:max-w-none">
                <span className="label text-accent">Plate 01</span>
                <span className="label text-right">
                  {plate.title} · {plate.category} · Studio concept
                </span>
              </figcaption>
            </figure>
          )}
        </div>

        {/* Discipline index */}
        <nav aria-label="Disciplines" className="grid border-t border-border sm:grid-cols-3">
          {disciplines.map((d, i) => (
            <Link
              key={d.n}
              href={d.href}
              className={`group flex items-baseline justify-between gap-4 py-6 transition-colors sm:px-6 ${
                i > 0 ? "border-t border-border sm:border-l sm:border-t-0" : "sm:pl-0"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="label text-accent">{d.n}</span>
                <span className="font-heading text-2xl text-foreground transition-transform duration-500 group-hover:translate-x-1">
                  {d.title}
                </span>
              </span>
              <span aria-hidden className="text-muted-foreground transition-colors group-hover:text-accent">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
