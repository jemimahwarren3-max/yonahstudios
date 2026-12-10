"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatsappLink } from "@/lib/site";
import { StudioClock } from "@/components/site/studio-clock";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA({
  heading = "Your next chapter deserves a better digital presence.",
  text = "Tell us about your business and what you want to achieve. We'll help you bring it to life, thoughtfully and beautifully.",
}: {
  heading?: string;
  text?: string;
}) {
  const blockRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!blockRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The whole block lifts up and reveals — the closing punch
    gsap.from(blockRef.current, {
      opacity: 0,
      y: 48,
      scale: 0.98,
      duration: 0.9,
      ease: "expo.out",
      scrollTrigger: {
        trigger: blockRef.current,
        start: "top 85%",
      },
    });

    // Heading slides up with slight delay
    const h2 = blockRef.current.querySelector("h2");
    if (h2) {
      gsap.from(h2, {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: blockRef.current,
          start: "top 85%",
        },
      });
    }

    // CTAs pop in last
    const ctaRow = blockRef.current.querySelector("[data-cta-row]");
    if (ctaRow) {
      gsap.from(ctaRow.children, {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: blockRef.current,
          start: "top 85%",
        },
      });
    }
  }, { scope: blockRef });

  return (
    <section className="pb-20 sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div ref={blockRef} className="border border-border bg-foreground px-8 py-20 sm:px-16 sm:py-28">
          <div className="mb-12 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-background/40">
              Yonah Studios
            </span>
            <StudioClock />
          </div>

          <h2 className="max-w-3xl font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[0.95] tracking-tight text-background">
            {heading}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/60">
            {text}
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row" data-cta-row>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-foreground transition-opacity hover:opacity-80"
            >
              Chat on WhatsApp →
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-background/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-background transition-colors hover:border-background"
            >
              Start a project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
