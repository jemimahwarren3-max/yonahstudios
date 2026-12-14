"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/ui/container";

const principles = [
  {
    number: "01",
    label: "Craft over decoration",
    body: "Every decision earns its place. We don't add things because they look busy — we add them because they communicate.",
  },
  {
    number: "02",
    label: "Outcomes over outputs",
    body: "A logo is a deliverable. A brand that makes people want to work with you is the outcome. We care about the second thing.",
  },
  {
    number: "03",
    label: "Less, done better",
    body: "Restraint is a skill. The cleaner the work, the longer it lasts.",
  },
] as const;

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!leftRef.current || !rightRef.current) return;
    if (prefersReducedMotion()) return;

    const heading = leftRef.current.querySelector("[data-headline]");
    if (heading) {
      const split = new SplitText(heading, { type: "lines" });
      gsap.from(split.lines, {
        opacity: 0, y: 24, duration: 0.7, stagger: 0.12, ease: "expo.out",
        scrollTrigger: { trigger: leftRef.current, start: "top 82%" },
      });
    }

    const rows = rightRef.current.querySelectorAll("[data-principle]");
    gsap.from(rows, {
      opacity: 0, y: 20, duration: 0.55, stagger: 0.12, ease: "power2.out",
      scrollTrigger: { trigger: rightRef.current, start: "top 80%" },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="border-y border-border py-24 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left — sticky manifesto */}
          <div ref={leftRef} className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-3 text-muted-foreground">Our philosophy</p>
            <div className="mb-8 h-px w-8 bg-accent/50" />

            <div data-headline>
              <p className="font-heading text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[1.0] tracking-tight text-foreground">
                Good design doesn&apos;t ask<br />for attention.
              </p>
              <p className="mt-2 font-heading text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[1.0] tracking-tight">
                It <span className="italic text-accent">earns</span> it.
              </p>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              We start with what your business needs to say, and work backwards.
              Every decision earns its place.
            </p>
          </div>

          {/* Right — principles */}
          <div ref={rightRef} className="divide-y divide-border border-y border-border">
            {principles.map((p) => (
              <div key={p.label} className="py-8" data-principle>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{p.number}</span>
                  <h3 className="font-heading text-xl font-bold text-foreground">{p.label}</h3>
                </div>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
