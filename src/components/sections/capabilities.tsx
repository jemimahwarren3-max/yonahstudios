import { services } from "@/lib/data/services";
import { Container } from "@/components/site/container";

// Three distinct blob shapes — never the same two adjacent
const BLOBS = ["blob-a", "blob-c", "blob-e"] as const;
// Vertical offsets so the cards feel hand-placed, not grid-stamped
const OFFSETS = ["mt-0", "mt-10", "mt-4"] as const;
// Faint tinted fills for each blob
const FILLS = [
  "oklch(0.86 0.22 134 / 0.08)",   // lime
  "oklch(0.72 0.18 220 / 0.08)",   // blue
  "oklch(0.78 0.16 32 / 0.08)",    // amber
];

const ICONS = ["✦", "◈", "⬡"] as const;

export function Capabilities() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <div className="mb-16 max-w-xl">
          <p className="eyebrow mb-4 text-muted-foreground">What we do</p>
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight text-foreground">
            Three disciplines,
            <br />
            one creative partner.
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={`relative ${OFFSETS[i]}`}
            >
              {/* Blob shape — the visual anchor, not a plain card */}
              <div
                className={`relative mb-6 h-40 w-40 ${BLOBS[i]}`}
                style={{ background: FILLS[i] }}
                aria-hidden
              >
                <span
                  className="absolute inset-0 flex items-center justify-center font-heading text-4xl text-foreground/20"
                  aria-hidden
                >
                  {ICONS[i]}
                </span>
              </div>

              <p className="eyebrow mb-3 text-muted-foreground">
                {service.number}
              </p>
              <h3 className="font-heading text-xl font-bold leading-tight text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-5 space-y-1.5">
                {service.deliverables.slice(0, 4).map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span
                      className="h-px w-3 flex-shrink-0"
                      style={{ background: "oklch(0.86 0.22 134)" }}
                      aria-hidden
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
