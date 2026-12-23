import Image from "next/image";
import Link from "next/link";
import { portfolio } from "@/lib/data/portfolio";

const tags = ["Brand identity", "Packaging", "Social media", "Campaigns", "Websites", "Reels"];

/** About the studio, with a dark card of plain facts beside a piece of work. */
export function StudioAbout() {
  return (
    <section className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-medium">About the studio</span>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
            Small studio. Big ideas.
          </h2>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
            We take on a few brands at a time and do the work ourselves, from the
            first sketch to the monthly feed. Every post is approved by you
            before it goes out.
          </p>
          <Link href="/about" className="mt-8 inline-flex rounded-full border border-foreground/20 px-6 py-3 text-[15px] font-semibold hover:border-foreground">
            More about us
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-5 lg:col-span-7">
          <div className="flex flex-col justify-between rounded-[28px] bg-foreground p-7 text-background sm:col-span-3 sm:p-9">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-5xl font-extrabold tracking-[-0.04em]">{portfolio.length}</p>
                <p className="mt-1 text-sm text-background/65">pieces in the portfolio</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold tracking-[-0.04em]">3</p>
                <p className="mt-1 text-sm text-background/65">disciplines under one roof</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {tags.map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full border border-background/25 px-4 py-2 text-sm font-medium ${i % 2 ? "-rotate-2" : "rotate-1"}`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <Link href="/work/medusa-fragrance" className="group relative block min-h-[18rem] overflow-hidden rounded-[28px] sm:col-span-2">
            <Image
              src="/portfolio/medusa-fragrance.jpg"
              alt="Medusa, identity and packaging by Yonah Studios"
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
