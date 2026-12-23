"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/ui/container";

export function IntroStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
    if (dividerRef.current) {
      tl.fromTo(dividerRef.current,
        { scaleX: 0, transformOrigin: "left", immediateRender: false },
        { scaleX: 1, duration: 0.8, ease: "expo.out" }
      );
    }
    if (headlineRef.current) {
      const split = new SplitText(headlineRef.current, { type: "words" });
      tl.fromTo(split.words,
        { opacity: 0, y: 60, skewY: 4, immediateRender: false },
        { opacity: 1, y: 0, skewY: 0, duration: 0.75, stagger: 0.06, ease: "expo.out" },
        "-=0.5"
      );
    }
    if (bodyRef.current) {
      tl.fromTo(bodyRef.current,
        { opacity: 0, y: 24, immediateRender: false },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
        "-=0.3"
      );
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-foreground py-32 sm:py-48">
      {/* Concentric circle accent — echoes the Yonah Studios services poster's red circle */}
      <div aria-hidden className="pointer-events-none absolute right-[-160px] top-[-160px] h-[500px] w-[500px] rounded-full"
        style={{ border: "1px solid color-mix(in srgb, var(--accent) 18%, transparent)", background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 6%, transparent), transparent 65%)" }} />
      <div aria-hidden className="pointer-events-none absolute right-[-70px] top-[-70px] h-[280px] w-[280px] rounded-full"
        style={{ border: "1px solid color-mix(in srgb, var(--accent) 10%, transparent)" }} />

      <Container>
        <div ref={dividerRef} className="mb-14 h-px bg-background/15" style={{ transformOrigin: "left" }} />

        <div className="grid items-end gap-10 lg:grid-cols-[1fr_180px]">
          <h2 ref={headlineRef}
            className="font-heading text-[clamp(2.8rem,6.5vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.03em] text-background">
            We make<br />
            ideas<br />
            <span className="italic text-background/25">impossible</span><br />
            <span>to ignore.</span>
          </h2>

          {/* Vertical discipline strip — desktop only */}
          <div className="hidden flex-col items-end gap-3 pb-1 lg:flex">
            <p className="mb-2 font-mono text-[8px] uppercase tracking-[0.25em] text-background/20">What we do</p>
            {["Social Media Direction", "Brand Identity", "Digital Experiences"].map((s) => (
              <span key={s} className="text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-background/35">{s}</span>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <p ref={bodyRef} className="max-w-lg text-lg leading-relaxed text-background/55">
            Yonah Studios is an independent, founder-led studio that art-directs
            and runs social media for a small number of premium brands, from
            the identity behind the feed to every post in it.
          </p>
        </div>
      </Container>
    </section>
  );
}
