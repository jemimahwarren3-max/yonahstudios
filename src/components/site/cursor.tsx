"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = glowRef.current;
    if (!el) return;

    // Reveal once we know it's a fine-pointer device
    gsap.set(el, { opacity: 1 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onEnter = () =>
      gsap.to(el, { scale: 1.5, opacity: 0.85, duration: 0.3, ease: "power2.out" });
    const onLeave = () =>
      gsap.to(el, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });

    window.addEventListener("mousemove", onMove, { passive: true });

    // Attach magnetic effect to interactive elements
    const targets = document.querySelectorAll<HTMLElement>("a, button");
    targets.forEach((t) => {
      t.addEventListener("mouseenter", onEnter);
      t.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      targets.forEach((t) => {
        t.removeEventListener("mouseenter", onEnter);
        t.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 440,
        height: 440,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, oklch(0.86 0.22 134 / 0.10) 0%, oklch(0.86 0.22 134 / 0.04) 40%, transparent 70%)",
        mixBlendMode: "screen",
        pointerEvents: "none",
        zIndex: 9999,
        opacity: 0,
        transform: "translate(-50%, -50%)",
        willChange: "transform",
      }}
    />
  );
}
