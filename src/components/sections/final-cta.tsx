import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { whatsappLink } from "@/lib/site";
import { StudioClock } from "@/components/site/studio-clock";

/** Closing invitation on the dark gallery band. */
export function FinalCTA({
  heading = "Accepting a limited number of clients for 2027.",
  text = "Tell us about your brand and where it is going. Every engagement starts with a consultation and a written proposal.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="band-ink py-28 sm:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex items-center justify-between border-b border-[var(--band-rule)] pb-6">
          <span className="label text-[var(--bronze-light)]">Consultations</span>
          <StudioClock className="label text-[var(--band-quiet)]" />
        </div>

        <Reveal className="mt-16 grid gap-12 lg:grid-cols-12">
          <h2 className="font-heading text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[0.98] tracking-[-0.035em] text-[var(--band-paper)] lg:col-span-9">
            {heading}
          </h2>
          <div className="flex flex-col justify-end gap-8 lg:col-span-3">
            <p className="text-base leading-relaxed text-[var(--band-quiet)]">{text}</p>
            <div className="flex flex-col gap-4">
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center justify-between gap-3 rounded-full bg-[var(--band-paper)] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--band-ink)] transition-colors duration-300 hover:bg-[var(--bronze-light)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--bronze-light)]"
              >
                Request a consultation
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-between gap-3 rounded-full border border-[var(--band-rule)] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--band-paper)] transition-colors duration-300 hover:border-[var(--bronze-light)] hover:text-[var(--bronze-light)]"
              >
                WhatsApp the founder
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
