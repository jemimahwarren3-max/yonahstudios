"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, SplitText);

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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // SplitText on the manifesto headline
    const heading = leftRef.current.querySelector("p");
    if (heading) {
      const split = new SplitText(heading, { type: "lines" });
      gsap.from(split.lines, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: leftRef.current, start: "top 82%" },
      });
      // cleanup handled by gsap.context revert
    }

    // Principle rows slide in from right
    const rows = rightRef.current.querySelectorAll("[data-principle]");
    gsap.from(rows, {
      opacity: 0,
      y: 20,
      duration: 0.55,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: {
        trigger: rightRef.current,
        start: "top 80%",
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="border-y border-border py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left — sticky manifesto */}
          <div ref={leftRef} className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-6 text-muted-foreground">Our philosophy</p>
            <p className="font-heading text-[clamp(1.75rem,3.5vw,3rem)] font-bold leading-[1.1] tracking-tight text-foreground">
              Good design doesn&apos;t ask for attention.
              <br />
              It earns it.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We start with what your business needs to say, and work backwards.
              Every decision earns its place.
            </p>
          </div>

          {/* Right — principles */}
          <div ref={rightRef} className="space-y-0 divide-y divide-border border-y border-border">
            {principles.map((p) => (
              <div key={p.label} className="py-8" data-principle>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
                  {p.number}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
                  {p.label}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
