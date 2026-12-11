"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, SplitText);

const steps = [
  {
    number: "01",
    title: "Discover",
    body: "We learn what your business does, who it serves, and what success looks like. No assumptions.",
  },
  {
    number: "02",
    title: "Imagine",
    body: "Concepts, directions and ideas — shaped by research and built for your audience.",
  },
  {
    number: "03",
    title: "Create",
    body: "Every pixel, word and animation with purpose. Craft that earns attention.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "Handed over ready to perform — with clarity, documentation and ongoing support.",
  },
] as const;

export function CreativeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "lines" });
      gsap.from(split.lines, {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.1,
        ease: "expo.out",
        immediateRender: false,
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });
    }

    // Connecting line draws across
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left", immediateRender: false },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Steps stagger in
    const steps = sectionRef.current?.querySelectorAll("[data-step]");
    if (steps) {
      gsap.from(steps, {
        opacity: 0,
        y: 36,
        duration: 0.7,
        stagger: 0.14,
        ease: "expo.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current?.querySelector("[data-steps-grid]"),
          start: "top 78%",
        },
      });
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-20">
          <p className="eyebrow mb-4 text-muted-foreground">The process</p>
          <h2
            ref={headingRef}
            className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground"
          >
            Deliberate.
            <br />
            Start to finish.
          </h2>
        </div>

        {/* Connecting line — desktop only */}
        <div className="relative mb-0 hidden lg:block">
          <div
            ref={lineRef}
            className="absolute top-7 left-0 right-0 h-px bg-border"
          />
        </div>

        <div
          data-steps-grid
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:border-t lg:border-border"
        >
          {steps.map((step, i) => (
            <div
              key={step.number}
              data-step
              className="relative lg:border-r lg:border-border lg:px-8 lg:pt-10 lg:first:pl-0 lg:last:border-r-0"
            >
              {/* Number node on the line */}
              <div className="mb-6 flex items-center gap-4 lg:block">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground lg:mt-6 lg:block">
                  <span className="lg:hidden">{step.title}</span>
                </h3>
              </div>

              <h3 className="mb-3 hidden font-heading text-xl font-bold text-foreground lg:block">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
