import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** Home hero: bold headline, two clear actions, one large piece of real work. */
export function StudioHero() {
  return (
    <section className="px-3 pt-24 sm:px-5 sm:pt-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col justify-between rounded-[28px] bg-white px-6 py-10 sm:px-10 sm:py-14 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-medium text-foreground">
              <span className="h-2 w-2 rounded-full bg-[var(--pop)]" aria-hidden="true" />
              Design and social media studio
            </span>
            <h1 className="mt-8 text-[clamp(2.8rem,7.2vw,6.75rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-foreground">
              We make brands people <span className="text-[var(--pop)]">stop for.</span>
            </h1>
            <p className="mt-8 max-w-lg text-[1.0625rem] leading-relaxed text-muted-foreground">
              Identity, packaging, campaigns and monthly social media for brands
              that want to be noticed and remembered. A small studio, so every
              piece gets real attention.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-[15px] font-semibold text-background transition-opacity hover:opacity-85"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 text-[15px] font-semibold text-foreground transition-colors hover:border-foreground"
            >
              See the work
            </Link>
          </div>
        </div>

        <Link
          href="/work/outrun"
          className="group relative block min-h-[28rem] overflow-hidden rounded-[28px] bg-foreground lg:col-span-5"
        >
          <Image
            src="/portfolio/outrun.jpg"
            alt="Outrun, a campaign by Yonah Studios"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-full bg-white/95 px-5 py-3 text-[15px] font-semibold text-[#111]">
            Outrun campaign
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
