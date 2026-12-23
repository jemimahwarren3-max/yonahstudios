import { Reveal } from "@/components/motion/reveal";

const steps = [
  { n: "01", title: "Consultation", text: "A 30 to 45 minute call about your business, your guests and what isn't working yet. No selling." },
  { n: "02", title: "Assessment", text: "A written look at your channels, site, reviews and competitors, with your strengths first." },
  { n: "03", title: "Proposal", text: "Two options side by side, a 90-day plan and the monthly fee, valid for 14 days." },
  { n: "04", title: "Partnership", text: "Monthly art direction, content days and a quarterly review of what worked." },
];

/** How an engagement runs, from first call to ongoing partnership. */
export function LuxeMethod() {
  return (
    <section className="border-t border-border py-28 sm:py-36" aria-labelledby="method">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label text-muted-foreground">How we work</p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-9">
            <h2
              id="method"
              className="max-w-3xl font-heading text-[clamp(2.4rem,5vw,4.75rem)] leading-[1] tracking-[-0.03em] text-foreground"
            >
              Every engagement begins with a <em className="italic text-accent">conversation.</em>
            </h2>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:ml-[25%] lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.07} className="bg-background pb-2 pr-6 pt-8 sm:pl-6 sm:first:pl-0 lg:[&:nth-child(1)]:pl-0">
              <span className="label text-accent">{s.n}</span>
              <h3 className="mt-6 font-heading text-[1.75rem] leading-tight text-foreground">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
