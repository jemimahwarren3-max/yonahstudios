import Link from "next/link";
import { site, whatsappLink, mailtoLink } from "@/lib/site";

/** Closing block on every page: the studio email, large, and two plain ways to start. */
export function FinalCTA({
  heading = "Have a project in mind?",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-border px-3 py-20 sm:px-5 sm:py-32">
      <p className="text-[1.0625rem] text-muted-foreground">{heading}</p>
      <a
        href={mailtoLink}
        className="mt-4 block break-words text-[clamp(1.9rem,6.4vw,7rem)] font-semibold leading-[1] tracking-[-0.05em] text-foreground underline-offset-[0.12em] hover:underline"
      >
        {site.email}
      </a>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[1.0625rem]">
        <Link href="/contact" className="font-medium text-foreground underline underline-offset-4 hover:no-underline">
          Use the project form
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
        >
          Message on WhatsApp
        </a>
      </div>
    </section>
  );
}
