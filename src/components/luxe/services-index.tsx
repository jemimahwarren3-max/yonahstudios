import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { services } from "@/lib/data/services";

const lead = ["social", "branding", "web"] as const;

/** Numbered service index: a few strong rows instead of a grid of cards. */
export function LuxeServicesIndex() {
  const rows = lead
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  return (
    <section className="py-28 sm:py-40" aria-labelledby="services-index">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-muted-foreground">Services</p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-9">
            <h2
              id="services-index"
              className="max-w-3xl font-heading text-[clamp(2.4rem,5vw,4.75rem)] leading-[1] tracking-[-0.03em] text-foreground"
            >
              Three disciplines, one <em className="italic text-accent">accountable</em> studio.
            </h2>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-border lg:ml-[25%]">
          {rows.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 0.06} className="border-b border-border">
              <Link
                href={`/services/${s.slug}`}
                className="group grid gap-4 py-10 transition-colors sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,22rem)_2rem] sm:items-baseline sm:gap-8"
              >
                <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-heading text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.02] tracking-[-0.025em] text-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {s.title}
                </span>
                <span className="text-[0.95rem] leading-relaxed text-muted-foreground">
                  {s.description}
                </span>
                <span aria-hidden className="hidden text-xl text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground lg:ml-[25%]">
          Also available within an engagement: search visibility, paid social and
          interface design.{" "}
          <Link href="/services" className="border-b border-foreground/30 text-foreground hover:border-accent hover:text-accent">
            All services
          </Link>
        </p>
      </div>
    </section>
  );
}
