"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger, SplitText);

const disciplines = [
  {
    number: "01",
    title: "Digital Experiences",
    items: [
      "Website design and development",
      "Business websites",
      "Landing pages",
      "E-commerce experiences",
    ],
    href: "/services/web",
  },
  {
    number: "02",
    title: "Visual Identity",
    items: [
      "Logo design",
      "Brand identity systems",
      "Creative direction",
      "Brand collateral",
    ],
    href: "/services/branding",
  },
  {
    number: "03",
    title: "Creative Content",
    items: [
      "Promotional graphics",
      "Digital campaigns and visual assets",
      "Social media content creation",
    ],
    href: "/services/content",
  },
] as const;

export function WhatWeCreate() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (headingRef.current) {
      const split = new SplitText(headingRef.current, { type: "lines" });
      gsap.from(split.lines, {
        opacity: 0,
        y: 30,
        duration: 0.65,
        stagger: 0.1,
        ease: "expo.out",
        immediateRender: false,
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });
    }

    const cards = sectionRef.current?.querySelectorAll("[data-discipline]");
    if (cards) {
      gsap.from(cards, {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.12,
        ease: "expo.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current?.querySelector("[data-grid]"),
          start: "top 80%",
        },
      });
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-20 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow mb-4 text-muted-foreground">What we create</p>
            <h2
              ref={headingRef}
              className="font-heading text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[0.95] tracking-tight text-foreground"
            >
              Three disciplines.
              <br />
              One creative vision.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:text-right">
            We are not a full-service marketing agency. We focus on building
            websites, developing visual identities and creating compelling
            content.
          </p>
        </div>

        <div
          data-grid
          className="grid gap-px border border-border bg-border sm:grid-cols-3"
        >
          {disciplines.map((d) => (
            <div
              key={d.number}
              data-discipline
              className="group relative flex flex-col bg-background p-8 sm:p-10 transition-colors duration-300 hover:bg-muted"
            >
              {/* Large background number */}
              <span
                className="pointer-events-none absolute right-6 top-6 select-none font-heading font-bold leading-none text-foreground/[0.04]"
                style={{ fontSize: "clamp(4rem,10vw,8rem)" }}
                aria-hidden
              >
                {d.number}
              </span>

              <span className="mb-6 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                {d.number}
              </span>

              <h3 className="font-heading text-[clamp(1.4rem,2.5vw,2rem)] font-bold leading-tight tracking-tight text-foreground">
                {d.title}
              </h3>

              <ul className="mt-6 flex flex-col gap-2.5">
                {d.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                  >
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent/60" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={d.href}
                className="mt-auto pt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-200 group-hover:text-foreground"
              >
                Explore
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
