import { whatsappLink } from "@/lib/site";
import { StudioClock } from "@/components/site/studio-clock";

export function FinalCTA({
  heading = "Your next chapter deserves a better digital presence.",
  text = "Tell us about your business and what you want to achieve. We'll help you bring it to life, thoughtfully and beautifully.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="pb-20 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="border border-border bg-foreground px-8 py-20 sm:px-16 sm:py-28">
          {/* Top meta row */}
          <div className="mb-12 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-background/40">
              Yonah Studios
            </span>
            <StudioClock />
          </div>

          {/* Heading */}
          <h2 className="max-w-3xl font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[0.95] tracking-tight text-background">
            {heading}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/60">
            {text}
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-foreground transition-opacity hover:opacity-80"
            >
              Chat on WhatsApp →
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-background/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-background transition-colors hover:border-background"
            >
              Start a project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
