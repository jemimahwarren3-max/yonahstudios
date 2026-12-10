"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 301;
const TIER1_FRAMES = 30;
const BATCH_SIZE = 15;

// Act milestones (0-indexed)
const ACT1_END = 83;    // frame 84
const ACT2_START = 101; // frame 102
const ACT2_END = 198;   // frame 199
const ACT3_START = 216; // frame 217

function frameSrc(n: number) {
  return `/frames/frame_${String(n).padStart(4, "0")}.webp`;
}

export function CinematicScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const frameObjRef = useRef({ frame: 0 });
  const rafRef = useRef<number | null>(null);
  const lastDrawnRef = useRef(-1);

  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  // Draw a specific frame index onto canvas
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img) {
      // Fallback: find nearest loaded frame
      let nearest = index;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (index - d >= 0 && imagesRef.current[index - d]) {
          nearest = index - d;
          break;
        }
        if (index + d < TOTAL_FRAMES && imagesRef.current[index + d]) {
          nearest = index + d;
          break;
        }
      }
      if (nearest === index) return;
      drawFrame(nearest);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover math
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, sx * dpr, sy * dpr, sw * dpr, sh * dpr);
  }, []);

  // Resize canvas with DPR
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    drawFrame(Math.round(frameObjRef.current.frame));
  }, [drawFrame]);

  // Load a single image
  function loadImage(index: number): Promise<void> {
    return new Promise((resolve) => {
      if (imagesRef.current[index]) { resolve(); return; }
      const img = new Image();
      img.onload = () => { imagesRef.current[index] = img; resolve(); };
      img.onerror = () => resolve();
      img.src = frameSrc(index + 1);
    });
  }

  useEffect(() => {
    // Tier 1: load first 30 frames, paint frame 1 immediately
    const tier1Indices = Array.from({ length: TIER1_FRAMES }, (_, i) => i);
    let loaded1 = 0;

    const loadTier1 = async () => {
      await Promise.all(
        tier1Indices.map((i) =>
          loadImage(i).then(() => {
            loaded1++;
            setProgress(Math.round((loaded1 / TIER1_FRAMES) * 100));
            if (loaded1 === 1) drawFrame(0);
          })
        )
      );
      setLoaded(true);

      // Tier 2: background batch loading
      const remaining = Array.from(
        { length: TOTAL_FRAMES - TIER1_FRAMES },
        (_, i) => TIER1_FRAMES + i
      );
      for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
        const batch = remaining.slice(i, i + BATCH_SIZE);
        await Promise.all(batch.map(loadImage));
      }
    };

    loadTier1();

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [drawFrame, resizeCanvas]);

  useEffect(() => {
    if (!loaded) return;

    const ctx = gsap.context(() => {
      const proxy = frameObjRef.current;

      gsap.to(proxy, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: () => {
            const idx = Math.round(proxy.frame);
            if (idx === lastDrawnRef.current) return;
            lastDrawnRef.current = idx;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(idx));
          },
        },
      });

      // Act 1 — headline
      gsap.fromTo(
        "#act1-text",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          scrollTrigger: {
            trigger: "#cinematic-scroll-wrapper",
            start: "5% top",
            end: "15% top",
            scrub: true,
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.to("#act1-text", {
        opacity: 0,
        y: -24,
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "26% top",
          end: "32% top",
          scrub: true,
        },
      });

      // Act 2 — slam in
      gsap.fromTo(
        "#act2-text",
        { opacity: 0, scale: 1.15 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          scrollTrigger: {
            trigger: "#cinematic-scroll-wrapper",
            start: "36% top",
            end: "44% top",
            scrub: true,
          },
        }
      );
      gsap.to("#act2-text", {
        opacity: 0,
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "62% top",
          end: "68% top",
          scrub: true,
        },
      });

      // Act 3 — fade in studio lockup + CTA
      gsap.fromTo(
        "#act3-text",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: "#cinematic-scroll-wrapper",
            start: "74% top",
            end: "84% top",
            scrub: true,
          },
        }
      );

      // Scroll cue
      gsap.to("#scroll-cue", {
        opacity: 0,
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "3% top",
          end: "8% top",
          scrub: true,
        },
      });
    });

    return () => {
      ctx.revert();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame]);

  return (
    <>
      {/* Preloader */}
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/30">
            {String(progress).padStart(2, "0")}%
          </p>
          <div className="mt-4 h-px w-32 bg-white/10">
            <div
              className="h-full bg-white/60 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* 500vh scroll container */}
      <div
        id="cinematic-scroll-wrapper"
        style={{ height: "500vh" }}
        className="relative"
      >
        {/* Sticky canvas */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <canvas ref={canvasRef} className="block" />

          {/* Scroll cue */}
          <div
            id="scroll-cue"
            className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
              Scroll to investigate
            </span>
            <div className="h-8 w-px animate-pulse bg-gradient-to-b from-white/30 to-transparent" />
          </div>

          {/* Act 1 */}
          <div
            id="act1-text"
            className="pointer-events-none absolute left-[8vw] top-1/2 -translate-y-1/2"
            style={{ opacity: 0 }}
          >
            <p className="max-w-[40vw] font-heading text-[clamp(2rem,5vw,5rem)] font-bold leading-[0.95] tracking-tight text-white drop-shadow-2xl">
              Most brands blend into the noise.
            </p>
          </div>

          {/* Act 2 */}
          <div
            id="act2-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-heading text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight text-white drop-shadow-2xl">
              We build
              <br />
              the anomaly.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
              Branding · Web · 3D Motion
            </p>
          </div>

          {/* Act 3 */}
          <div
            id="act3-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Yonah Studios
            </p>
            <p className="mt-4 font-heading text-[clamp(2.5rem,6vw,6rem)] font-bold leading-[0.9] tracking-tight text-white">
              Your next chapter.
              <br />
              Beautifully built.
            </p>
            <div className="pointer-events-auto mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:border-white"
              >
                View selected work →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-black transition-opacity hover:opacity-80"
              >
                Start a project →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
