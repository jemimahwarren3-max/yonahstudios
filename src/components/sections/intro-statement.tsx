"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function IntroStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    });

    // Divider line draws in
    if (dividerRef.current) {
      tl.fromTo(
        dividerRef.current,
        { scaleX: 0, transformOrigin: "left", immediateRender: false },
        { scaleX: 1, duration: 0.8, ease: "expo.out" }
      );
    }

    // Headline — word by word
    if (headlineRef.current) {
      const split = new SplitText(headlineRef.current, { type: "words" });
      tl.fromTo(
        split.words,
        { opacity: 0, y: 60, skewY: 4, immediateRender: false },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: "expo.out",
        },
        "-=0.5"
      );
    }

    // Body fades up
    if (bodyRef.current) {
      tl.fromTo(
        bodyRef.current,
        { opacity: 0, y: 24, immediateRender: false },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
        "-=0.3"
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-foreground py-32 sm:py-48"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div
          ref={dividerRef}
          className="mb-14 h-px bg-background/15"
          style={{ transformOrigin: "left" }}
        />

        <h2
          ref={headlineRef}
          className="font-heading text-[clamp(2.6rem,6vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-background"
        >
          We make ideas
          <br />
          <span className="text-background/40">impossible</span>
          <br />
          <span>to ignore.</span>
        </h2>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <p
            ref={bodyRef}
            className="text-lg leading-relaxed text-background/55 lg:col-span-2"
          >
            Yonah Studios is an independent creative studio building distinctive
            digital experiences, identities and visual content for ambitious
            businesses and brands.
          </p>
        </div>
      </div>
    </section>
  );
}
