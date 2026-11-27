import { Container } from "@/components/site/container";

const principles = [
  {
    label: "Craft over decoration",
    body: "Every decision earns its place. We don't add things because they look busy — we add them because they communicate.",
  },
  {
    label: "Outcomes over outputs",
    body: "A logo is a deliverable. A brand that makes people want to work with you is the outcome. We care about the second thing.",
  },
  {
    label: "Less, done better",
    body: "Restraint is a skill. The cleaner the work, the longer it lasts.",
  },
] as const;

export function Philosophy() {
  return (
    <section className="border-y border-border py-24 sm:py-36">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow mb-6 text-muted-foreground">How we think</p>
          <p className="font-heading text-[clamp(1.6rem,3.5vw,3rem)] font-bold leading-[1.1] tracking-tight text-foreground">
            We don&apos;t start with templates.{" "}
            <span className="text-muted-foreground/50">
              We start with what your business needs to say, and work backwards.
            </span>
          </p>
        </div>

        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.label} className="bg-background p-8">
              <span
                aria-hidden
                className="mb-5 inline-block font-heading text-sm font-bold"
                style={{ color: "oklch(0.86 0.22 134)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground">
                {p.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
