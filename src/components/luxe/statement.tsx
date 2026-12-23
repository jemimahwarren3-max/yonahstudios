import { Reveal } from "@/components/motion/reveal";

/** The studio in one considered paragraph. */
export function LuxeStatement() {
  return (
    <section className="py-28 sm:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        <Reveal className="lg:col-span-3">
          <p className="label text-muted-foreground">The studio</p>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-9">
          <p className="font-heading text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.12] tracking-[-0.02em] text-foreground">
            Yonah is a small, founder-led studio. We take on a limited number of
            brands each year and give each one the attention of a{" "}
            <em className="italic text-accent">private atelier</em>: one visual
            system, one voice, and every post considered before it goes out.
          </p>
          <div className="mt-12 grid max-w-3xl gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {[
              ["10", "monthly clients at most"],
              ["1", "accountable person, the founder"],
              ["0", "posts published without your approval"],
            ].map(([n, t]) => (
              <div key={t}>
                <p className="font-heading text-5xl leading-none text-foreground">{n}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
