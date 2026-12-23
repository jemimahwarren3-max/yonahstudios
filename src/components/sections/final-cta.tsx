import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, whatsappLink, mailtoLink } from "@/lib/site";

/** Closing band on every page: a dark rounded card with the ways to start. */
export function FinalCTA({
  heading = "Let's make something people stop for.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="px-3 pb-6 sm:px-5">
      <div className="relative overflow-hidden rounded-[28px] bg-foreground px-6 py-16 text-background sm:px-12 sm:py-24">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--pop)] opacity-90 blur-[2px]" />
        <h2 className="relative max-w-3xl text-[clamp(2.2rem,5.5vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em]">
          {heading}
        </h2>
        <a href={mailtoLink} className="relative mt-8 inline-block break-all text-xl font-semibold underline underline-offset-4 hover:no-underline sm:text-2xl">
          {site.email}
        </a>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--pop)] px-6 py-3.5 text-[15px] font-semibold text-[#111] hover:opacity-90">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-background/30 px-6 py-3.5 text-[15px] font-semibold hover:border-background">
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
