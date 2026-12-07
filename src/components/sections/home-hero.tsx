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
          ],
          { opacity: 1, y: 0, skewY: 0, scale: 1 }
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
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" },
          0
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-[12vh] pt-32"
    >
      {/* Organic accent blob — inspired by Adoimate's gradient swirl */}
      <div
        ref={blobRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-0"
      >
        {/* Large lime swirl top-right */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "70vw",
            height: "70vw",
            maxWidth: 900,
            maxHeight: 900,
            borderRadius: "42% 58% 65% 35% / 45% 40% 60% 55%",
            background:
              "radial-gradient(ellipse at 60% 40%, oklch(0.86 0.22 134 / 0.18) 0%, oklch(0.86 0.22 134 / 0.06) 50%, transparent 75%)",
            transform: "rotate(-15deg)",
          }}
        />
        {/* Smaller secondary blob — mid-left */}
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            left: "-8%",
            width: "45vw",
            height: "45vw",
            maxWidth: 560,
            maxHeight: 560,
            borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%",
            background:
              "radial-gradient(ellipse at 40% 60%, oklch(0.72 0.18 220 / 0.10) 0%, transparent 70%)",
            transform: "rotate(20deg)",
          }}
        />
        {/* Wavy outline ring — Kiddy-inspired organic boundary */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          fill="none"
          style={{
            position: "absolute",
            top: "5%",
            right: "5%",
            width: "55vw",
            maxWidth: 700,
            opacity: 0.07,
            transform: "rotate(10deg)",
          }}
        >
          <path
            d="M400 80 C520 60 680 120 740 240 C800 360 780 520 680 620 C580 720 420 760 300 720 C180 680 80 580 60 460 C40 340 100 180 200 120 C260 88 330 96 400 80Z"
            stroke="oklch(0.86 0.22 134)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M400 120 C500 100 640 155 695 265 C750 375 735 510 645 600 C555 690 405 728 295 692 C185 656 97 564 78 452 C59 340 112 192 204 136 C262 102 326 136 400 120Z"
            stroke="oklch(0.86 0.22 134)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            fill="none"
          />
        </svg>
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
