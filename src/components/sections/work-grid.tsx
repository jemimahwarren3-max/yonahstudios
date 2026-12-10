"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectVisual } from "@/components/concept/project-visual";
import { showcaseItems } from "@/lib/data/showcase";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Filter = "all" | "live" | "concept";

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All Work", count: 6 },
  { id: "live", label: "Live Sites", count: 3 },
  { id: "concept", label: "Studio Concepts", count: 3 },
];

export function WorkGrid() {
  const [active, setActive] = useState<Filter>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visible = showcaseItems.filter((item) => {
    if (active === "live") return item.external;
    if (active === "concept") return !item.external;
    return true;
  });

  useGSAP(() => {
    if (!headingRef.current || !gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // SplitText on heading — chars stagger in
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

    // Stagger reveal on cards
    gsap.from(gridRef.current.children, {
      opacity: 0,
      y: 36,
      duration: 0.6,
      stagger: 0.09,
      ease: "power2.out",
      scrollTrigger: {
        trigger: gridRef.current,
        start: "top 82%",
      },
    });

    return () => split.revert();
  }, { scope: sectionRef });

  return (
    <section id="work" ref={sectionRef} className="py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">Selected Work</p>
            <h2
              ref={headingRef}
              className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground"
            >
              Work we&apos;re proud of.
            </h2>
          </div>

          {/* Filter tabs */}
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

        <div ref={gridRef} className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => (
            <WorkCard key={item.name} item={item} index={i} />
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
          >
            View all work
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function WorkCard({
  item,
  index,
}: {
  item: (typeof showcaseItems)[number];
  index: number;
}) {
  const isLive = item.external;
  const content = (
    <div className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.name} — ${item.sector}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            priority={index < 3}
          />
        ) : item.project ? (
          <div className="h-full w-full">
            <ProjectVisual project={item.project} />
          </div>
        ) : null}
        <div className="absolute bottom-3 left-3">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1"
            style={
              isLive
                ? { background: "oklch(0.86 0.22 134 / 0.15)", color: "oklch(0.5 0.15 134)" }
                : { background: "rgba(20,20,19,0.08)", color: "var(--muted-foreground)" }
            }
          >
            {item.tag}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-xl text-foreground">{item.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{item.sector}</p>
        </div>
        <span className="mt-1 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5">
          {isLive ? "↗" : "→"}
        </span>
      </div>
    </div>
  );

  if (isLive) return <a href={item.href} target="_blank" rel="noopener noreferrer">{content}</a>;
  return <Link href={item.href}>{content}</Link>;
}
