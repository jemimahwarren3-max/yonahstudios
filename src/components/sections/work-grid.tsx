"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/ui/container";
import { ProjectVisual } from "@/components/concept/project-visual";
import { showcaseItems, type ShowcaseItem } from "@/lib/data/showcase";

type Filter = "all" | "live" | "concept";

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All Work", count: 6 },
  { id: "live", label: "Live Sites", count: 3 },
  { id: "concept", label: "Studio Concepts", count: 3 },
];

export function WorkGrid() {
  const [active, setActive] = useState<Filter>("all");
  const [hovered, setHovered] = useState<ShowcaseItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const visible = showcaseItems.filter((item) => {
    if (active === "live") return item.external;
    if (active === "concept") return !item.external;
    return true;
  });

  // Floating preview follows cursor
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cursorRef.current) return;
    const rect = sectionRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gsap.to(cursorRef.current, {
      x: x + 24,
      y: y - 80,
      duration: 0.35,
      ease: "power2.out",
    });
  }, []);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    if (!headingRef.current) return;

    const split = new SplitText(headingRef.current, { type: "chars" });
    gsap.from(split.chars, {
      opacity: 0,
      y: 18,
      rotateX: -35,
      duration: 0.55,
      stagger: 0.012,
      ease: "expo.out",
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 88%",
      },
    });

    if (listRef.current) {
      gsap.from(listRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 82%",
        },
      });
    }

    return () => split.revert();
  }, { scope: sectionRef });

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 sm:py-36"
      onMouseMove={onMouseMove}
    >
      {/* Floating image preview */}
      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-50 h-[220px] w-[300px] overflow-hidden transition-opacity duration-200"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        {hovered && (
          hovered.image ? (
            <Image
              src={hovered.image}
              alt={hovered.name}
              fill
              sizes="300px"
              className="object-cover object-top"
            />
          ) : hovered.project ? (
            <div className="h-full w-full">
              <ProjectVisual project={hovered.project} />
            </div>
          ) : null
        )}
      </div>

      <Container>
        {/* Header row */}
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">Selected Work</p>
            <h2
              ref={headingRef}
              className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground"
            >
              Work we&apos;re proud of.
            </h2>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-border bg-muted p-1">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all duration-200 ${
                  active === f.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
                <span className="ml-1.5 opacity-50">({f.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project list */}
        <ol ref={listRef} className="divide-y divide-border border-t border-border">
          {visible.map((item, i) => (
            <ProjectRow
              key={item.name}
              item={item}
              index={i}
              onHover={setHovered}
            />
          ))}
        </ol>

        <div className="mt-10 flex justify-end">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
          >
            View all work
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ProjectRow({
  item,
  index,
  onHover,
}: {
  item: ShowcaseItem;
  index: number;
  onHover: (item: ShowcaseItem | null) => void;
}) {
  const isLive = item.external;
  const num = String(index + 1).padStart(2, "0");

  const inner = (
    <div
      className="group flex items-center gap-6 py-6 sm:py-8"
      onMouseEnter={() => onHover(item)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Number */}
      <span className="w-8 shrink-0 font-mono text-[11px] tracking-[0.08em] text-muted-foreground/50">
        {num}
      </span>

      {/* Thumbnail — visible on mobile only; desktop uses floating preview */}
      <div className="relative h-14 w-20 shrink-0 overflow-hidden bg-muted sm:hidden">
        {item.image ? (
          <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover object-top" />
        ) : item.project ? (
          <div className="h-full w-full">
            <ProjectVisual project={item.project} />
          </div>
        ) : null}
      </div>

      {/* Title + sector */}
      <div className="flex flex-1 items-baseline gap-4">
        <h3 className="font-heading text-[clamp(1.25rem,2.5vw,2rem)] font-bold leading-tight text-foreground transition-colors duration-200 group-hover:text-accent">
          {item.name}
        </h3>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:block">
          {item.sector}
        </span>
      </div>

      {/* Tag + arrow */}
      <div className="flex items-center gap-4">
        <span
          className="hidden font-mono text-[10px] uppercase tracking-[0.1em] sm:block"
          style={
            isLive
              ? { color: "oklch(0.5 0.15 134)" }
              : { color: "var(--muted-foreground)" }
          }
        >
          {item.tag}
        </span>
        <span className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-1">
          {isLive ? "↗" : "→"}
        </span>
      </div>
    </div>
  );

  if (isLive) return <li><a href={item.href} target="_blank" rel="noopener noreferrer">{inner}</a></li>;
  return <li><Link href={item.href}>{inner}</Link></li>;
}
