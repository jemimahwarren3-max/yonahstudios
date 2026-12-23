import Link from "next/link";

const disciplines = [
  {
    title: "Social media",
    href: "/services/social",
    items: ["Art direction", "Monthly content", "Reels and stories", "Campaigns and launches", "Community care", "Paid social"],
  },
  {
    title: "Brand identity",
    href: "/services/branding",
    items: ["Logo and identity", "Packaging", "Brand guidelines", "Print and signage", "Pitch decks"],
  },
  {
    title: "Websites",
    href: "/services/web",
    items: ["Design", "Build", "Online shops and booking", "Search visibility"],
  },
];

/** What the studio does, as a plain list. */
export function StudioDisciplines() {
  return (
    <section className="border-t border-border px-3 py-20 sm:px-5 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <h2 className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em] text-foreground lg:col-span-4">
          What we do
        </h2>
        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {disciplines.map((d) => (
            <div key={d.title}>
              <Link href={d.href} className="text-xl font-semibold tracking-[-0.02em] text-foreground underline-offset-4 hover:underline">
                {d.title}
              </Link>
              <ul className="mt-4 space-y-1.5 text-[1.0625rem] text-muted-foreground">
                {d.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
