"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/ui/container";
import Link from "next/link";

const disciplines = [
  {
    number: "01",
    title: "Social Media Direction",
    items: ["Social strategy and art direction", "Monthly brand editorial and campaigns", "Content days and Reels", "Community care and monthly reporting"],
    href: "/services/social",
    accentColor: "var(--accent)",
  },
  {
    number: "02",
    title: "Brand Identity",
    items: ["Brand strategy", "Identity systems and guidelines", "Creative direction", "Packaging and collateral"],
    href: "/services/branding",
    accentColor: "var(--foreground)",
  },
  {
    number: "03",
    title: "Digital Experiences",
    items: ["Website design and development", "Booking and enquiry journeys", "Landing pages for launches", "E-commerce experiences"],
    href: "/services/web",
    accentColor: "var(--muted-foreground)",
  },
] as const;

export function WhatWeCreate() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "lines" });
      gsap.from(split.lines, {
        opacity: 0, y: 30, duration: 0.65, stagger: 0.1, ease: "expo.out",
        immediateRender: false,
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });
    }
    const cards = sectionRef.current?.querySelectorAll("[data-discipline]");
    if (cards) {
      gsap.from(cards, {
        opacity: 0, y: 40, duration: 0.7, stagger: 0.12, ease: "expo.out",
        immediateRender: false,
        scrollTrigger: { trigger: sectionRef.current?.querySelector("[data-grid]"), start: "top 80%" },
      });
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 sm:py-36">
      <Container>
        <div className="mb-20 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">What we create</p>
            <h2 ref={headingRef}
              className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground">
              Three disciplines.<br />One creative vision.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:text-right">
            One studio takes care of how your brand looks and speaks, on your
            feed, in your identity and on your website. We work with a small
            number of clients at a time.
          </p>
        </div>

        <div data-grid className="grid gap-px border border-border bg-border sm:grid-cols-3">
          {disciplines.map((d) => (
            <div key={d.number} data-discipline
              className="group relative flex flex-col overflow-hidden bg-background p-8 transition-colors duration-300 hover:bg-muted sm:p-10"
              style={{ borderTop: `2px solid ${d.accentColor}` }}>

              {/* Huge ghost number pinned bottom-right */}
              <span aria-hidden
                className="pointer-events-none absolute bottom-0 right-0 select-none font-heading font-bold leading-[0.75] text-foreground/5"
                style={{ fontSize: "clamp(5rem,14vw,11rem)" }}>
                {d.number}
              </span>

              <span className="mb-auto font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: d.accentColor }}>
                {d.number}
              </span>

              <div className="mt-10 pb-2">
                <h3 className="font-heading text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold leading-tight tracking-tight text-foreground">
                  {d.title}
                </h3>

                <ul className="mt-6 flex flex-col divide-y divide-border">
                  {d.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 py-2.5 text-sm text-muted-foreground">
                      <span aria-hidden className="h-px w-4 shrink-0 bg-border" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link href={d.href}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                  Explore
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
