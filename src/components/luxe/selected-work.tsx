import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { pick, pieceImage, portfolio } from "@/lib/data/portfolio";

/** Plate positions on a 12-column grid: deliberate scale jumps, one reading path. */
const layout = [
  { slug: "sunbird-cacao", cls: "lg:col-span-5 lg:col-start-1", sizes: "(max-width: 1024px) 100vw, 40vw" },
  { slug: "last-lantern", cls: "lg:col-span-4 lg:col-start-8 lg:mt-48", sizes: "(max-width: 1024px) 80vw, 30vw" },
  { slug: "victoria-falls", cls: "lg:col-span-4 lg:col-start-2", sizes: "(max-width: 1024px) 80vw, 30vw" },
  { slug: "blue-hour-jazz", cls: "lg:col-span-4 lg:col-start-8 lg:mt-28", sizes: "(max-width: 1024px) 90vw, 30vw" },
  { slug: "baobab-fizz", cls: "lg:col-span-4 lg:col-start-1 lg:mt-8", sizes: "(max-width: 1024px) 90vw, 30vw" },
  { slug: "cheers-to-us", cls: "lg:col-span-4 lg:col-start-7 lg:mt-36", sizes: "(max-width: 1024px) 80vw, 30vw" },
];

/** Selected work, hung like a gallery wall on a dark band. */
export function LuxeSelectedWork() {
  const pieces = pick(...layout.map((l) => l.slug));
  return (
    <section className="band-ink py-24 sm:py-36" aria-labelledby="selected-work">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-[var(--band-rule)] pb-8">
          <div>
            <p className="label text-[var(--bronze-light)]">Selected work</p>
            <h2
              id="selected-work"
              className="mt-5 max-w-3xl font-heading text-[clamp(2.4rem,5vw,4.75rem)] leading-[1] tracking-[-0.03em] text-[var(--band-paper)]"
            >
              Made to be looked at <em className="italic text-[var(--bronze-light)]">twice.</em>
            </h2>
          </div>
          <Link
            href="/work"
            className="label border-b border-[var(--band-rule)] pb-1 text-[var(--band-paper)] transition-colors hover:border-[var(--bronze-light)] hover:text-[var(--bronze-light)]"
          >
            View all {portfolio.length} pieces
          </Link>
        </div>

        <div className="mt-16 grid gap-y-16 sm:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {pieces.map((piece, i) => {
            const spot = layout.find((l) => l.slug === piece.slug);
            return (
              <Reveal key={piece.slug} className={spot?.cls} delay={(i % 2) * 0.08}>
                <Link href={`/work/${piece.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
                    <Image
                      src={pieceImage(piece)}
                      alt={`${piece.title}, ${piece.category.toLowerCase()} by Yonah Studios`}
                      fill
                      sizes={spot?.sizes ?? "50vw"}
                      className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-[var(--band-rule)] pt-4">
                    <div className="flex items-baseline gap-5">
                      <span className="label text-[var(--bronze-light)]">
                        Plate {String(i + 2).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-2xl leading-tight text-[var(--band-paper)] transition-colors group-hover:text-[var(--bronze-light)]">
                        {piece.title}
                      </h3>
                    </div>
                    <span className="label shrink-0 text-[var(--band-quiet)]">
                      {piece.category}
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-20 max-w-xl text-sm leading-relaxed text-[var(--band-quiet)]">
          Brands shown are original studio concepts, made to show the standard
          we bring to client work.
        </p>
      </div>
    </section>
  );
}
