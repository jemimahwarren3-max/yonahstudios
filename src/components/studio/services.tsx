import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const cards = [
  {
    title: "Social media",
    text: "A look and voice for your channels, then monthly posts, Reels, stories and campaigns, art-directed and approved by you.",
    href: "/services/social",
    image: "/portfolio/cheers-to-us.jpg",
  },
  {
    title: "Brand identity",
    text: "Logo, colours, type, packaging and a guide your team can use, so everything you put out looks like one brand.",
    href: "/services/branding",
    image: "/portfolio/sunbird-cacao.jpg",
  },
  {
    title: "Websites",
    text: "Fast, good-looking sites, shops and booking pages that work well on phones and turn visits into enquiries.",
    href: "/services/web",
    image: "/portfolio/last-lantern.jpg",
  },
];

/** Three services as image cards. */
export function StudioServices() {
  return (
    <section className="px-3 pb-20 sm:px-5 sm:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-medium">What we do</span>
          <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
            From first idea to <span className="text-[var(--pop)]">finished feed.</span>
          </h2>
        </div>
        <Link href="/services" className="inline-flex rounded-full border border-foreground/20 px-6 py-3 text-[15px] font-semibold hover:border-foreground">
          All services
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.title} href={c.href} className="group flex flex-col overflow-hidden rounded-[28px] bg-white">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={c.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-foreground">{c.title}</h3>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
