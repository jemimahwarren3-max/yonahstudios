"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { showcaseItems } from "@/lib/data/showcase";
import { ProjectVisual } from "@/components/concept/project-visual";

gsap.registerPlugin(ScrollTrigger);

// Clip shapes cycled per item — never two adjacent items share one
const CLIPS = ["clip-a", "clip-b", "clip-c", "clip-a", "clip-b", "clip-c"];
// Accent panel colours behind each clip-cut
const PANELS = [
  "oklch(0.86 0.22 134 / 0.18)",  // lime
  "oklch(0.72 0.18 220 / 0.18)",  // blue
  "oklch(0.78 0.16 32 / 0.18)",   // amber
  "oklch(0.86 0.22 134 / 0.14)",
  "oklch(0.72 0.18 220 / 0.14)",
  "oklch(0.78 0.16 32 / 0.14)",
];

export function ScrollShowcase({ id }: { id?: string }) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const n = showcaseItems.length;
        const slides = gsap.utils.toArray<HTMLElement>(".showcase-slide");
        const textPanels = gsap.utils.toArray<HTMLElement>(".showcase-text");

        // Set all slides invisible initially except the first
        gsap.set(slides, { opacity: 0, scale: 1.15 });
        gsap.set(textPanels, { opacity: 0, y: 24 });
        gsap.set(slides[0], { opacity: 1, scale: 1 });
        gsap.set(textPanels[0], { opacity: 1, y: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: stickyRef.current,
            start: "top top",
            end: `+=${n * 100}vh`,
            scrub: 1.2,
          },
        });

        // Between each pair of slides: outgoing scales up+fades, incoming scales down+fades in
        for (let i = 0; i < n - 1; i++) {
          tl.to(slides[i], { opacity: 0, scale: 1.18, duration: 1 }, i)
            .to(textPanels[i], { opacity: 0, y: -20, duration: 0.6 }, i)
            .fromTo(
              slides[i + 1],
              { opacity: 0, scale: 1.15 },
              { opacity: 1, scale: 1, duration: 1 },
              i + 0.3
            )
            .fromTo(
              textPanels[i + 1],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.7 },
              i + 0.4
            );
        }

        return () => mm.revert();
      });
    },
    { scope: triggerRef }
  );

  return (
    <div ref={triggerRef} id={id} className="relative">
      {/* Sticky viewport — desktop only */}
      <div
        ref={stickyRef}
        className="hidden md:grid md:grid-cols-[1fr_1fr] md:h-screen md:items-center"
      >
        {/* Left: image stack */}
        <div className="relative h-full overflow-hidden">
          {showcaseItems.map((item, i) => (
            <div
              key={item.name}
              className="showcase-slide absolute inset-0 flex items-center justify-center p-10"
              style={{ opacity: 0, willChange: "transform, opacity" }}
            >
              {/* Accent panel behind clip-cut */}
              <div
                className="relative w-full max-w-[520px]"
                style={{ aspectRatio: "4/3" }}
              >
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: PANELS[i % PANELS.length],
                    borderRadius: 2,
                  }}
                />
                <div
                  className={`relative h-full w-full overflow-hidden ${CLIPS[i % CLIPS.length]}`}
                  style={{ transform: `rotate(${i % 2 === 0 ? "-1.5" : "1.5"}deg)` }}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={`${item.name} — ${item.sector}`}
                      fill
                      sizes="520px"
                      className="object-cover object-top"
                      style={{ transform: "scale(1.25) rotate(1.5deg)" }}
                      priority={i === 0}
                    />
                  ) : item.project ? (
                    <div className="h-full w-full scale-110">
                      <ProjectVisual project={item.project} />
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: text stack */}
        <div className="relative flex h-full items-center px-12 lg:px-16">
          {showcaseItems.map((item, i) => (
            <div
              key={item.name}
              className="showcase-text absolute inset-x-12 lg:inset-x-16"
              style={{ opacity: 0, willChange: "opacity, transform" }}
            >
              <span
                className="eyebrow mb-6 inline-block"
                style={{
                  color: item.external
                    ? "oklch(0.86 0.22 134)"
                    : "oklch(0.58 0.012 260)",
                }}
              >
                {item.tag}
              </span>
              <h2 className="font-heading text-[clamp(2rem,4vw,3.8rem)] font-bold leading-[0.95] tracking-tight text-foreground">
                {item.name}
              </h2>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.1em] text-muted-foreground">
                {item.sector}
              </p>
              <p className="mt-6 max-w-xs text-base leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <div className="mt-8">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-accent/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.06em] text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:border-accent"
                  >
                    View live site
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-semibold uppercase tracking-[0.06em] text-foreground transition-all duration-300 hover:border-foreground"
                  >
                    View case study
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spacer for the pin duration — desktop only */}
      <div
        className="hidden md:block"
        style={{ height: `${showcaseItems.length * 100}vh` }}
        aria-hidden
      />

      {/* Mobile: plain stacked list */}
      <div className="flex flex-col gap-20 px-5 py-20 md:hidden">
        {showcaseItems.map((item, i) => {
          const blobClasses = ["blob-a", "blob-b", "blob-c", "blob-d", "blob-e", "blob-f"];
          return (
            <div key={item.name} className="flex flex-col gap-6">
              {/* Image */}
              <div className="relative" style={{ aspectRatio: "4/3" }}>
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: PANELS[i % PANELS.length],
                  }}
                  className={blobClasses[i % blobClasses.length]}
                />
                <div
                  className={`relative h-full w-full overflow-hidden ${blobClasses[i % blobClasses.length]}`}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={`${item.name} — ${item.sector}`}
                      fill
                      sizes="100vw"
                      className="object-cover object-top"
                      style={{ transform: "scale(1.2)" }}
                    />
                  ) : item.project ? (
                    <div className="h-full w-full">
                      <ProjectVisual project={item.project} />
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Text */}
              <div>
                <span
                  className="eyebrow mb-3 inline-block"
                  style={{
                    color: item.external
                      ? "oklch(0.86 0.22 134)"
                      : "oklch(0.58 0.012 260)",
                  }}
                >
                  {item.tag}
                </span>
                <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground">
                  {item.name}
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  {item.sector}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-5">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
                    >
                      View live site ↗
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      View case study →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
