"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/lib/data/services";

const groups = [
  {
    label: "Brand",
    slugs: ["branding"],
  },
  {
    label: "Web & Product",
    slugs: ["web", "uiux"],
  },
  {
    label: "Growth & Motion",
    slugs: ["seo", "ads", "social", "content"],
  },
];

export function DisciplinesAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-16 grid gap-6 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">What we do</p>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground">
              Three disciplines,
              <br />
              one creative partner.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground sm:text-right">
            From brand identity to growth marketing — everything under one roof, working as a single team.
          </p>
        </div>

        <div className="space-y-0 divide-y divide-border border-y border-border">
          {groups.map((group) => {
            const groupServices = services.filter((s) =>
              group.slugs.includes(s.slug)
            );
            return (
              <div key={group.label}>
                {/* Group label */}
                <div className="py-3 px-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {group.label}
                  </span>
                </div>

                {/* Services in group */}
                {groupServices.map((service) => {
                  const isOpen = open === service.slug;
                  return (
                    <div key={service.slug} className="border-t border-border">
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : service.slug)}
                        className="group flex w-full items-center justify-between gap-4 px-1 py-5 text-left transition-colors hover:text-accent"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                            {service.number}
                          </span>
                          <span className="font-heading text-xl font-bold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                            {service.title}
                          </span>
                        </div>
                        <span
                          className="shrink-0 text-muted-foreground transition-transform duration-300"
                          style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                          aria-hidden
                        >
                          +
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 px-1">
                          <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
                            <div>
                              <p className="text-base leading-relaxed text-muted-foreground">
                                {service.description}
                              </p>
                              <ul className="mt-5 flex flex-wrap gap-2">
                                {service.deliverables.map((d) => (
                                  <li
                                    key={d}
                                    className="border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground"
                                  >
                                    {d}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <Link
                              href={`/services/${service.slug}`}
                              className="group inline-flex h-fit items-center gap-2 rounded-full border border-border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-foreground transition-colors hover:border-foreground"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Explore
                              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
