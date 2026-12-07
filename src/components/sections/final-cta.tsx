import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/site/cta";
import { Dove } from "@/components/brand/dove";
import { whatsappLink } from "@/lib/site";

export function FinalCTA({
  heading = "Make it. Post it. Get found.",
  text = "Yonah Studios designs your brand and makes sure people see it — across print, social, WhatsApp, Google and the web. Tell us what your business needs.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="pb-20 sm:pb-32">
      <Container>
        <Reveal>
          <div className="bg-foreground px-6 py-16 text-center text-background sm:px-16 sm:py-28 clip-a">
            <Dove className="mx-auto h-12 w-12 text-background/40" />
            <h2 className="mx-auto mt-10 max-w-3xl text-4xl leading-[1.05] tracking-tight text-background sm:text-6xl">
              {heading}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-background/60">{text}</p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-background px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-accent hover:text-accent-foreground clip-b"
              >
                Book a consultation →
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 border border-background/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-background transition-colors hover:border-background"
              >
                Start a project →
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
