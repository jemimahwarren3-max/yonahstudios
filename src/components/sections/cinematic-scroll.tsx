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
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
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
      await Promise.all(tier1.map((i) => loadImage(i).then(() => {
        n++;
        setProgress(Math.round((n / TIER1_FRAMES) * 100));
        if (n === 1) drawFrame(0);
      })));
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

    // Respect prefers-reduced-motion — show static first frame + all copy visible
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    const proxy = frameObjRef.current;

    const ctx = gsap.context(() => {
      // Pin the canvas container via GSAP — CSS sticky breaks when Lenis sets
      // overflow:hidden on html/body. pinSpacing:false lets the 500vh wrapper
      // remain the scroll spacer, keeping all act animation percentages unchanged.
      ScrollTrigger.create({
        trigger: "#cinematic-scroll-wrapper",
        start: "top top",
        end: "bottom bottom",
        pin: "#cinematic-scroll-inner",
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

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

      // Act 1 — visible immediately, fades out as video progresses
      gsap.set("#act1-text", { opacity: 1 });
      gsap.to("#act1-text", {
        opacity: 0,
        scrollTrigger: { trigger: "#cinematic-scroll-wrapper", start: "22% top", end: "30% top", scrub: true },
      });

      // Act 2 — what Yonah does
      gsap.fromTo("#act2-text", { opacity: 0, scale: 1.08 }, {
        opacity: 1, scale: 1,
        scrollTrigger: { trigger: "#cinematic-scroll-wrapper", start: "36% top", end: "46% top", scrub: true },
      });
      gsap.to("#act2-text", {
        opacity: 0,
        scrollTrigger: { trigger: "#cinematic-scroll-wrapper", start: "62% top", end: "68% top", scrub: true },
      });

      // Act 3 — the reveal
      gsap.fromTo("#act3-text", { opacity: 0 }, {
        opacity: 1,
        scrollTrigger: { trigger: "#cinematic-scroll-wrapper", start: "74% top", end: "84% top", scrub: true },
      });
    });

    return () => {
      clearTimeout(timer);
      ctx.revert();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame]);

  return (
    <>
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/30">
            {String(progress).padStart(2, "0")}%
          </p>
          <div className="mt-4 h-px w-32 bg-white/10">
            <div className="h-full bg-white/60 transition-all duration-150" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div id="cinematic-scroll-wrapper" style={{ height: "500vh" }} className="relative">
        <div id="cinematic-scroll-inner" className="h-screen w-full overflow-hidden bg-black">
          <canvas ref={canvasRef} className="block" />

          {/* Act 1 — left-anchored, responsive */}
          <div
            id="act1-text"
            className="pointer-events-none absolute inset-y-0 left-[6vw] flex flex-col justify-center max-w-[90vw] sm:max-w-[48vw] lg:max-w-[42vw]"
            style={{ opacity: 1 }}
          >
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
              ZW · ZA · Remote
            </p>
            <p className="font-heading text-[clamp(1.6rem,4vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-white drop-shadow-2xl">
              Most businesses here are invisible online.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/50 max-w-[80vw] sm:max-w-none">
              Not because the work isn&apos;t good.
              <br className="hidden sm:block" />
              Because the brand, the website and the content
              <br className="hidden sm:block" />
              aren&apos;t doing their job.
            </p>
          </div>

          {/* Act 2 — centred */}
          <div
            id="act2-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">What we do</p>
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

          {/* Act 3 — centred reveal */}
          <div
            id="act3-text"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
              Yonah Studios · Zimbabwe & South Africa
            </p>
            <p className="mt-5 font-heading text-[clamp(2rem,5.5vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white drop-shadow-2xl">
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
