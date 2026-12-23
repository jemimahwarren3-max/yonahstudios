import type { CSSProperties } from "react";

const steps = [
  { n: "01", title: "Consultation", text: "A short call about your brand, your customers and what isn't working yet.", image: "/portfolio/victoria-falls.jpg" },
  { n: "02", title: "Assessment", text: "A written look at your channels, site and competitors, with your strengths first.", image: "/portfolio/baobab-fizz.jpg" },
  { n: "03", title: "Proposal", text: "Two options side by side, a 90-day plan and the monthly fee.", image: "/portfolio/blue-hour-jazz.jpg" },
  { n: "04", title: "Partnership", text: "Monthly art direction, content and a quarterly review of what worked.", image: "/portfolio/happy-food.jpg" },
];

/** How we work: numbers cut out of the studio's own work. */
export function StudioProcess() {
  return (
    <section className="rounded-[28px] bg-white px-6 py-16 sm:mx-5 sm:px-12 sm:py-24 mx-3">
      <span className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-medium">How we work</span>
      <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
        A simple process. A big impact.
      </h2>
      <ol className="mt-12 divide-y divide-border">
        {steps.map((s, i) => (
          <li
            key={s.n}
            className={`flex flex-col items-start gap-4 py-10 sm:flex-row sm:items-center sm:gap-12 ${i % 2 ? "sm:flex-row-reverse sm:text-right" : ""}`}
          >
            <span
              className="image-numeral shrink-0 text-[clamp(7rem,17vw,14rem)] font-extrabold leading-[0.8] tracking-[-0.06em]"
              style={{ "--numeral-image": `url(${s.image})` } as CSSProperties}
              aria-hidden="true"
            >
              {s.n}
            </span>
            <div className={`max-w-md ${i % 2 ? "sm:ml-auto" : ""}`}>
              <h3 className="text-3xl font-bold tracking-[-0.03em] text-foreground">
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
