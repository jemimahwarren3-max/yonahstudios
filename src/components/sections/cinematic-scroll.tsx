"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 301;
const TIER1_FRAMES = 30;
const BATCH_SIZE = 15;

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

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let img = imagesRef.current[index];

    if (!img) {
      // Find nearest loaded frame
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (index - d >= 0 && imagesRef.current[index - d]) { img = imagesRef.current[index - d]; break; }
        if (index + d < TOTAL_FRAMES && imagesRef.current[index + d]) { img = imagesRef.current[index + d]; break; }
      }
      if (!img) return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.width / dpr;
    const ch = canvas.height / dpr;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, ((cw - sw) / 2) * dpr, ((ch - sh) / 2) * dpr, sw * dpr, sh * dpr);
  }, []);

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
    const tier1 = Array.from({ length: TIER1_FRAMES }, (_, i) => i);
    let n = 0;
    const loadTier1 = async () => {
      await Promise.all(
        tier1.map((i) =>
          loadImage(i).then(() => {
            n++;
            setProgress(Math.round((n / TIER1_FRAMES) * 100));
            if (n === 1) drawFrame(0);
          })
        )
      );
      setLoaded(true);
      const rest = Array.from({ length: TOTAL_FRAMES - TIER1_FRAMES }, (_, i) => TIER1_FRAMES + i);
      for (let i = 0; i < rest.length; i += BATCH_SIZE) {
        await Promise.all(rest.slice(i, i + BATCH_SIZE).map(loadImage));
      }
    };
    loadTier1();
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [drawFrame, resizeCanvas]);

  useEffect(() => {
    if (!loaded) return;

    // Let Lenis settle before registering ScrollTrigger instances
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const proxy = frameObjRef.current;

    const ctx = gsap.context(() => {
      // Frame scrub — scrub: true because Lenis already handles momentum
      gsap.to(proxy, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(proxy.frame)));
            if (idx === lastDrawnRef.current) return;
            lastDrawnRef.current = idx;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(idx));
          },
        },
      });

      // ── Scroll cue fades out immediately ──
      gsap.to("#scroll-cue", {
        opacity: 0,
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "3% top",
          end: "8% top",
          scrub: true,
        },
      });

      // ── ACT 1 (0–30%): The problem — most businesses are invisible ──
      gsap.fromTo(
        "#act1-text",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: "#cinematic-scroll-wrapper",
            start: "5% top",
            end: "14% top",
            scrub: true,
          },
        }
      );
      gsap.to("#act1-text", {
        opacity: 0,
        y: -20,
        scrollTrigger: {
          trigger: "#cinematic-scroll-wrapper",
          start: "26% top",
          end: "32% top",
          scrub: true,
        },
      });

      // ── ACT 2 (34–66%): The breakthrough — what Yonah does ──
      gsap.fromTo(
        "#act2-text",
        { opacity: 0, scale: 1.08 },
        {
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: "#cinematic-scroll-wrapper",
            start: "36% top",
            end: "46% top",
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

      // ── ACT 3 (72–100%): Yonah Studios reveal + CTA ──
      gsap.fromTo(
        "#act3-text",
        { opacity: 0, y: 28 },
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
    });

    return () => {
      clearTimeout(timer);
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
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <canvas ref={canvasRef} className="block" />

          {/* Scroll cue */}
          <div
            id="scroll-cue"
            className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
              Scroll
            </span>
            <div className="h-8 w-px animate-pulse bg-gradient-to-b from-white/30 to-transparent" />
          </div>

          {/* ── ACT 1 ── The problem */}
          <div
            id="act1-text"
            className="pointer-events-none absolute left-[8vw] top-1/2 -translate-y-1/2"
            style={{ opacity: 0 }}
          >
            {/* Location tag */}
            <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
              ZW · ZA · Remote
            </p>
            {/* Problem headline */}
            <p className="max-w-[42vw] font-heading text-[clamp(1.9rem,4.5vw,4.5rem)] font-bold leading-[1] tracking-tight text-white drop-shadow-2xl">
              Most businesses here are invisible online.
            </p>
            {/* Specific, honest body */}
            <p className="mt-5 max-w-[32vw] text-sm leading-relaxed text-white/50">
              Not because the work isn&apos;t good.
              <br />
              Because the brand, the website and the content
              <br />
              aren&apos;t doing their job.
            </p>
          </div>

          {/* ── ACT 2 ── What Yonah does */}
          <div
            id="act2-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
              What we do
            </p>
            <p className="mt-4 font-heading text-[clamp(2.8rem,7vw,7.5rem)] font-bold leading-[0.9] tracking-tight text-white drop-shadow-2xl">
              We fix that.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              Brand identity, web design, paid advertising,
              <br />
              and social content — built to work together.
            </p>
            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
              Identity · Web · Paid Media · Social
            </p>
          </div>

          {/* ── ACT 3 ── Yonah Studios reveal */}
          <div
            id="act3-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
              Yonah Studios · Zimbabwe & South Africa
            </p>
            <p className="mt-5 font-heading text-[clamp(2.2rem,5.5vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white drop-shadow-2xl">
              A studio for businesses
              <br />
              that mean business.
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/45">
              Brand, web and paid media.
              <br />
              Done properly, from Zimbabwe.
            </p>
            <div className="pointer-events-auto mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-white"
              >
                View our work →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-black transition-opacity hover:opacity-80"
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
