"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

gsap.registerPlugin();

// Split a string into word spans for stagger animation
function WordSplit({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="hero-word inline-block"
          style={{ display: "inline-block", overflow: "hidden" }}
        >
          <span
            className="hero-word-inner"
            style={{ display: "inline-block" }}
          >
            {word}
          </span>
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        gsap.set(
          [
            eyebrowRef.current,
            ".hero-word-inner",
            subRef.current,
            ctaRef.current,
            blobRef.current,
            ".discipline-word",
            ".discipline-line",
          ],
          { opacity: 1, y: 0, x: 0, skewY: 0, scale: 1, scaleX: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          ".hero-word-inner",
          { opacity: 0, y: 80, skewY: 6 },
          {
            opacity: 1,
            y: 0,
            skewY: 0,
            duration: 0.9,
            stagger: 0.07,
          },
          "-=0.3"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.4"
        )
        .fromTo(
          blobRef.current,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" },
          0
        )
        .fromTo(
          ".discipline-word",
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
          0.1
        )
        .fromTo(
          ".discipline-line",
          { scaleX: 0, transformOrigin: "right" },
          { scaleX: 1, duration: 0.7, ease: "power2.out" },
          0.5
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-[12vh] pt-32"
    >
      {/* Discipline stack — right-side editorial typographic element */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 flex w-1/2 flex-col items-end justify-center overflow-hidden opacity-0 select-none sm:w-[45%]"
      >
        {["BRAND", "WEB", "MOTION"].map((word, i) => (
          <span
            key={word}
            className="discipline-word font-heading font-bold leading-none tracking-[-0.04em] text-foreground/[0.04]"
            style={{
              fontSize: "clamp(4rem, 11vw, 10rem)",
              marginRight: i === 1 ? "4vw" : i === 2 ? "8vw" : "0",
              lineHeight: 1.05,
            }}
          >
            {word}
          </span>
        ))}
        {/* Thin accent line */}
        <span
          className="discipline-line mt-6 mr-0 block h-px bg-accent"
          style={{ width: "clamp(60px, 12vw, 140px)" }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Eyebrow */}
        <p
          ref={eyebrowRef}
          className="eyebrow mb-8 text-muted-foreground opacity-0"
        >
          Brand · Web · Motion — Zimbabwe & South Africa
        </p>

        {/* Headline — word-stagger reveal */}
        <h1
          className="font-heading text-[clamp(3rem,8.5vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em] text-foreground"
          aria-label="We make work that outlasts the brief."
        >
          <WordSplit text="We make work" />
          <br />
          <WordSplit text="that outlasts" className="ml-[0.08em]" />
          <br />
          <span
            className="hero-word inline-block"
            style={{ display: "inline-block", overflow: "hidden" }}
          >
            <span
              className="hero-word-inner"
              style={{
                display: "inline-block",
                color: "oklch(0.86 0.22 134)",
              }}
            >
              the brief.
            </span>
          </span>
        </h1>

        {/* Sub-copy + CTA */}
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p
            ref={subRef}
            className="max-w-sm text-lg leading-relaxed text-muted-foreground opacity-0"
          >
            Yonah Studios is a remote brand, web and motion studio — crafting
            work that earns its place and lasts.
          </p>

          <div
            ref={ctaRef}
            className="flex flex-wrap items-center gap-4 opacity-0"
          >
            <a
              href="#work"
              className="group relative overflow-hidden bg-foreground px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-background transition-colors duration-300 hover:bg-accent hover:text-accent-foreground clip-b"
            >
              Selected work
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                ↓
              </span>
            </a>
            <Link
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
            >
              Start a project →
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="mt-20 flex items-center gap-3 text-muted-foreground/40">
          <span className="animate-scrollcue text-base">↓</span>
          <span className="eyebrow text-[0.6rem]">Scroll</span>
        </div>
      </div>
    </section>
  );
}
