# Boutique Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Yonah Studios to a $15–30K boutique design-agency standard — dark editorial palette, GSAP scroll-scrubbed showcase, irregular shapes on every container, expressive custom cursor, full site.

**Architecture:** Dark-base design tokens replace the warm ivory system site-wide. GSAP + Lenis replace browser scroll on the homepage; `motion` stays for simple per-page reveals. New homepage structure: hero (kinetic type) → pinned scroll showcase → capabilities (organic blob cards) → philosophy → contact CTA. Inner pages inherit the new tokens; their cards get irregular shapes.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, GSAP 3 + ScrollTrigger, Lenis, `motion` (retained), TypeScript.

**Spec:** This conversation (2026-11-27).

## Global Constraints

- Never use a plain rectangle as a decorative shape; every image/card container must use blob `border-radius`, `clip-path polygon`, or asymmetric crop — varied per item.
- GSAP pinned section must release automatically; mobile (< 768px) gets a plain stacked list, no pinning (`gsap.matchMedia`).
- Lenis must be synced to `gsap.ticker`; do NOT attach to native scroll.
- Cursor must use `mix-blend-mode: screen` radial gradient, never a hard dot or ring. Skip cursor on touch devices (`pointer: coarse`).
- `prefers-reduced-motion`: skip all GSAP pin/scrub/parallax; cursor hidden.
- Accent color (electric cobalt `oklch(0.62 0.28 265)`) used only for deliberate emphasis — never as a fill on more than one element per viewport.
- Never fabricate clients, testimonials, awards, or team.
- Keep all existing live-project data (`src/lib/data/work.ts`) and showcase items unchanged.

## Review Focus

- Lenis + GSAP ticker: if Lenis is initialized before GSAP loads, `gsap.ticker.add` throws — test that `LenisProvider` initializes inside a `useEffect` with GSAP imported.
- Mobile pin trap: if `gsap.matchMedia` condition is wrong, mobile users get stuck in the pinned showcase — verify the section scrolls natively on a 375px viewport.
- Showcase release: if `end` value on the ScrollTrigger is miscalculated, the pin never releases — verify scrolling past the last project un-pins and continues to the capabilities section.
- Cursor on SSR: `window` access outside `useEffect` causes hydration errors — cursor component must guard with `typeof window !== "undefined"`.
- Irregular shapes + overflow: blob shapes with `scale(1.2–1.3)` inner images can bleed if the wrapper lacks `overflow: hidden` — test each shape at mobile widths.

---

## File Map

| Action | Path | Purpose |
|--------|------|---------|
| Modify | `package.json` | add `gsap`, `lenis` |
| Modify | `src/app/globals.css` | dark editorial tokens, blob/clip utilities |
| Modify | `src/app/layout.tsx` | add `LenisProvider`, `Cursor` |
| Create | `src/components/site/lenis-provider.tsx` | Lenis init, synced to GSAP ticker |
| Create | `src/components/site/cursor.tsx` | Soft-glow cursor + magnetic effect |
| Modify | `src/components/sections/home-hero.tsx` | GSAP kinetic-type hero, no stock photo |
| Create | `src/components/sections/scroll-showcase.tsx` | GSAP pinned dolly-zoom crossfade showcase |
| Create | `src/components/sections/capabilities.tsx` | Organic blob capability cards |
| Create | `src/components/sections/philosophy.tsx` | Short confident philosophy strip |
| Modify | `src/app/page.tsx` | New homepage structure |
| Modify | `src/components/site/header.tsx` | Dark editorial header |
| Modify | `src/components/site/footer.tsx` | Updated footer for dark base |
| Modify | `src/components/concept/live-work-card.tsx` | Irregular blob/clip shapes |
| Modify | `src/components/concept/project-card.tsx` | Irregular blob/clip shapes |

---

### Task 1: Dependencies + Dark Design Tokens

**Files:**
- Modify: `package.json`
- Modify: `src/app/globals.css`

**Interfaces:**
- Produces: CSS custom properties `--accent` → electric cobalt; `--background` → near-black; `--foreground` → near-white; utility classes `.blob-{a..f}` for 6 distinct border-radius presets; `.clip-diagonal-{a..c}` for 3 clip-path variants.

- [ ] **Step 1: Install packages**

```bash
cd "C:\Users\jemim\Downloads\yonahsystems"
pnpm add gsap lenis
```

Expected: `package.json` gains `"gsap"` and `"lenis"` entries; no peer errors.

- [ ] **Step 2: Replace design tokens in `src/app/globals.css`**

Replace the `:root` block with:

```css
:root {
  /* Base — dark editorial */
  --background:    oklch(0.09 0.008 260);
  --foreground:    oklch(0.97 0.004 85);
  --card:          oklch(0.12 0.008 260);
  --card-foreground: oklch(0.97 0.004 85);
  --popover:       oklch(0.12 0.008 260);
  --popover-foreground: oklch(0.97 0.004 85);
  --muted:         oklch(0.16 0.008 260);
  --muted-foreground: oklch(0.60 0.012 260);
  --border:        oklch(0.22 0.008 260);
  --input:         oklch(0.22 0.008 260);
  --ring:          oklch(0.62 0.28 265);

  /* Accent — electric cobalt; use sparingly */
  --accent:        oklch(0.62 0.28 265);
  --accent-foreground: oklch(0.97 0.004 85);

  /* Semantic primaries */
  --primary:       oklch(0.97 0.004 85);
  --primary-foreground: oklch(0.09 0.008 260);
  --secondary:     oklch(0.16 0.008 260);
  --secondary-foreground: oklch(0.97 0.004 85);
  --destructive:   oklch(0.577 0.245 27.325);

  /* Legacy brand aliases (keep for components not yet updated) */
  --ivory:         oklch(0.97 0.004 85);
  --charcoal:      oklch(0.09 0.008 260);
  --terracotta:    oklch(0.62 0.28 265); /* remapped to accent */
  --terracotta-foreground: oklch(0.97 0.004 85);
  --cobalt:        oklch(0.62 0.28 265);

  --radius: 0.5rem;
  /* sidebar tokens unchanged */
  --sidebar: oklch(0.12 0.008 260);
  --sidebar-foreground: oklch(0.97 0.004 85);
  --sidebar-primary: oklch(0.97 0.004 85);
  --sidebar-primary-foreground: oklch(0.09 0.008 260);
  --sidebar-accent: oklch(0.16 0.008 260);
  --sidebar-accent-foreground: oklch(0.97 0.004 85);
  --sidebar-border: oklch(0.22 0.008 260);
  --sidebar-ring: oklch(0.62 0.28 265);
  --chart-1: oklch(0.62 0.28 265);
  --chart-2: oklch(0.72 0.08 62);
  --chart-3: oklch(0.55 0.05 50);
  --chart-4: oklch(0.80 0.04 40);
  --chart-5: oklch(0.40 0.03 50);
}
```

Remove the `.dark {}` block entirely (the base IS dark now).

- [ ] **Step 3: Add shape utilities after `@layer base`**

```css
/* ── Blob shapes ── each preset is distinct; never two adjacent items share one */
.blob-a { border-radius: 42% 58% 65% 35% / 45% 40% 60% 55%; }
.blob-b { border-radius: 60% 40% 30% 70% / 50% 60% 40% 50%; }
.blob-c { border-radius: 35% 65% 55% 45% / 60% 30% 70% 40%; }
.blob-d { border-radius: 50% 50% 70% 30% / 35% 65% 35% 65%; }
.blob-e { border-radius: 70% 30% 40% 60% / 55% 45% 65% 35%; }
.blob-f { border-radius: 30% 70% 60% 40% / 70% 30% 50% 50%; }

/* ── Diagonal clip-path frames ── cut reveals the layer behind */
.clip-a { clip-path: polygon(0 0, 100% 0, 100% 78%, 78% 100%, 0 100%); }
.clip-b { clip-path: polygon(0 0, 92% 0, 100% 10%, 100% 100%, 0 100%); }
.clip-c { clip-path: polygon(8% 0, 100% 0, 100% 100%, 0 100%, 0 12%); }
```

- [ ] **Step 4: Verify site compiles and renders dark background**

```bash
pnpm dev
```

Open http://localhost:3002. Background must be near-black (#0d0c11 approx), text near-white. No TypeScript/build errors.

- [ ] **Step 5: Commit**

```bash
git add package.json pnpm-lock.yaml src/app/globals.css
git commit -m "feat: dark editorial tokens, blob/clip utilities, add gsap+lenis deps"
```

---

### Task 2: Lenis Smooth Scroll + Custom Cursor

**Files:**
- Create: `src/components/site/lenis-provider.tsx`
- Create: `src/components/site/cursor.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: `<LenisProvider>` (wraps children, no props), `<Cursor>` (no props, renders nothing on touch/reduced-motion).

- [ ] **Step 1: Create `src/components/site/lenis-provider.tsx`**

```tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis();
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
```

- [ ] **Step 2: Create `src/components/site/cursor.tsx`**

Cursor renders a `div` positioned `fixed`, `pointer-events-none`, `z-[9999]`. It tracks `mousemove` via `useEffect`, updates `--cx`/`--cy` CSS vars with `gsap.quickTo` for a lagged follow. Visual: `width: 400px; height: 400px; background: radial-gradient(circle, oklch(0.62 0.28 265 / 0.12) 0%, transparent 70%); mix-blend-mode: screen; border-radius: 50%; transform: translate(-50%, -50%)`. Hidden when `prefers-reduced-motion` or `pointer: coarse`. On `mouseenter` over `a, button`, scale to 1.4 and increase opacity. On `mouseleave`, scale to 1.

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;
    el.style.opacity = "1";

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

    const move = (e: MouseEvent) => { xTo(e.clientX); yTo(e.clientY); };
    const enter = () => gsap.to(el, { scale: 1.4, opacity: 0.9, duration: 0.3 });
    const leave = () => gsap.to(el, { scale: 1, opacity: 1, duration: 0.3 });

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 400,
        height: 400,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, oklch(0.62 0.28 265 / 0.12) 0%, transparent 70%)",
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
```

- [ ] **Step 3: Add `LenisProvider` and `Cursor` to `src/app/layout.tsx`**

Wrap `<main>` (and siblings) in `<LenisProvider>`. Add `<Cursor />` as the first child of `<body>`. Keep `cursor: none` on `body` via `globals.css` only when cursor is active — add: `@media (pointer: fine) { body { cursor: none; } }`.

- [ ] **Step 4: Verify scroll and cursor**

`pnpm dev`. Smooth scroll should work. Cursor glow should follow mouse. No SSR hydration errors in the console.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/lenis-provider.tsx src/components/site/cursor.tsx src/app/layout.tsx src/app/globals.css
git commit -m "feat: Lenis smooth scroll synced to GSAP ticker, soft-glow custom cursor"
```

---

### Task 3: Homepage Hero — Kinetic Type

**Files:**
- Modify: `src/components/sections/home-hero.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: `<HomeHero />` — full-viewport section, no stock photo, GSAP character-stagger reveal on the headline.

- [ ] **Step 1: Rewrite `home-hero.tsx`**

Structure:
- Full-viewport `<section>` with `position: relative; overflow: hidden; min-height: 100svh; display: flex; align-items: flex-end; padding-bottom: 10vh`.
- Eyebrow: `Brand · Web · Motion — Zimbabwe & South Africa` — fade in on mount.
- Headline: `"We make work\nthat outlasts\nthe brief."` — split into `<span>` per word, stagger-reveal with GSAP `fromTo` (opacity 0→1, y 60→0, skewY 4→0, stagger 0.08, ease power4.out). Runs once on mount via `useGSAP`.
- Sub-copy: `"Yonah Studios is a remote brand, web and motion studio."` — fade in after headline completes.
- CTA: Two links — "Selected work" (scroll anchor `#work`) and "Start a project" (WhatsApp) — `whatsappLink()` from `@/lib/site`.
- Background: a large diagonal `clip-b` shape (`clip-path: polygon(0 0, 92% 0, 100% 10%, 100% 100%, 0 100%)`) absolutely positioned, filled with `var(--accent)` at `opacity: 0.06`, rotated `−3deg`, behind the text — creates a barely-visible angular accent without cluttering.
- No stock photo; no geometric color-block grid.
- `prefers-reduced-motion`: skip GSAP stagger, show text immediately.

Use `useGSAP` from `gsap/react`.

- [ ] **Step 2: Run site**

`pnpm dev`. Hero text must stagger-reveal on load. CTA buttons visible. Diagonal background shape faintly visible.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/home-hero.tsx
git commit -m "feat: GSAP kinetic-type hero, diagonal accent shape, no stock photo"
```

---

### Task 4: GSAP Scroll-Scrubbed Showcase

**Files:**
- Create: `src/components/sections/scroll-showcase.tsx`
- Modify: `src/app/page.tsx` (replace `<ShowcaseCarousel>` section with `<ScrollShowcase id="work" />`)

**Interfaces:**
- Consumes: `showcaseItems` from `@/lib/data/showcase` (unchanged array of 6 items).
- Produces: `<ScrollShowcase id?: string />` — pinned on desktop, stacked on mobile.

- [ ] **Step 1: Create `src/components/sections/scroll-showcase.tsx`**

**Desktop (≥ 768px):** Pin the section for `(items.length * 100)vh` of scroll. Each item occupies one "step". A ScrollTrigger scrubs through `0 → items.length−1`. At step `i`:
- Item `i` image panel: `opacity 1, scale 1`.
- Item `i−1` image (exiting): `opacity 0, scale 1.2` (dolly-zoom out).
- Item `i+1` image (entering): `opacity 0, scale 1.2` (dolly-zoom waiting).
- Only the current item is visible (`opacity > 0`); all others `opacity: 0, pointerEvents: none`.
- Text side: project name, sector, one-line outcome, "View Case Study" link. Crossfades with same scrub.

**Image containers:** Each gets a distinct irregular frame. Alternate through `clip-a`, `clip-b`, `clip-c` per item — with an accent-color panel behind the clip (so the cut reveals a colored fill). Image inside is `scale: 1.25`, counter-rotated `2deg` to cover corners.

**Mobile (< 768px):** No pinning. Plain `flex-col` stack of all items. Each item: full-width irregular-framed image above, text below. Use `blob-a` through `blob-f` cycling through items.

**Implementation notes:**
- Use `gsap.matchMedia()` to scope the pin to `(min-width: 768px)`.
- `ScrollTrigger.create({ trigger, pin: true, start: "top top", end: "+=" + (items.length * 100) + "vh", scrub: 1 })`.
- For the crossfade, use a `gsap.timeline({ scrollTrigger })` with `items.length − 1` segments of equal length. At each segment boundary, outgoing item fades + scales up, incoming item fades in + scales down.
- Release: the pin releases automatically at `end`; no extra logic needed.
- Wrap in `"use client"`.

- [ ] **Step 2: Update `src/app/page.tsx`**

Replace the `ShowcaseCarousel` section with:
```tsx
<ScrollShowcase id="work" />
```
Remove the old `import { ShowcaseCarousel }` line.

- [ ] **Step 3: Run site and verify**

`pnpm dev`. Scroll through homepage:
- Desktop: section pins at top, each scroll step crossfades to the next project, section releases after project 6.
- Mobile (devtools 375px): plain stacked list, no sticky behavior.
- `prefers-reduced-motion`: no pin/scrub; items shown as static stack.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/scroll-showcase.tsx src/app/page.tsx
git commit -m "feat: GSAP pinned dolly-zoom scroll showcase, mobile stacked fallback"
```

---

### Task 5: Capabilities + Philosophy Sections

**Files:**
- Create: `src/components/sections/capabilities.tsx`
- Create: `src/components/sections/philosophy.tsx`
- Modify: `src/app/page.tsx` (add both sections, remove old services grid and ProcessSection)

**Interfaces:**
- Consumes: `services` from `@/lib/data/services` (3 items).
- Produces: `<Capabilities />`, `<Philosophy />`.

- [ ] **Step 1: Create `src/components/sections/capabilities.tsx`**

Three cards, one per service. Each card:
- A blob-shape container (`blob-a`, `blob-c`, `blob-e` — one per card, never repeated). The blob is the visual anchor, not a background box — it's an abstract colored shape (each a different tint of `--muted`), not a plain rectangle.
- Inside: service name as large heading, 2–3 word descriptor as eyebrow, deliverables list (4 items).
- Cards laid out in a `grid-cols-1 sm:grid-cols-3` with offset vertical positions (`translate-y`) so they feel hand-placed: card 1 normal, card 2 `translate-y-8`, card 3 `translate-y-4`.
- No hover background swap (the blobs do the visual work).

- [ ] **Step 2: Create `src/components/sections/philosophy.tsx`**

Short, full-width, dark-on-dark section. Text only. No imagery.
- Eyebrow: `"How we think"`
- Statement: `"We don't start with templates. We start with what your business needs to say, and work backwards."` — render as large editorial text, `clamp(1.8rem, 4vw, 3.5rem)`.
- Three short principles in a row: `"Craft over decoration"`, `"Outcomes over outputs"`, `"Less, done better"` — each with a 1-sentence elaboration.
- Accent: a single cobalt `·` between the principles, no other decoration.

- [ ] **Step 3: Update `src/app/page.tsx`**

New section order:
1. `<HomeHero />`
2. `<ScrollShowcase id="work" />`
3. `<Capabilities />`
4. `<Philosophy />`
5. `<FinalCTA />`

Remove: `StatsStrip`, `ProcessSection`, `FaqSection`, `ShowcaseCarousel`, the value-points grid, the services grid, the coral statement band, the marquee.

- [ ] **Step 4: Run and verify**

`pnpm dev`. All five sections render. No broken imports. Blob shapes display without overflow on mobile.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/capabilities.tsx src/components/sections/philosophy.tsx src/app/page.tsx
git commit -m "feat: organic capabilities cards, philosophy section, streamlined homepage"
```

---

### Task 6: Header + Footer

**Files:**
- Modify: `src/components/site/header.tsx`
- Modify: `src/components/site/footer.tsx`

**Interfaces:**
- Produces: `<SiteHeader />` with dark-transparent base, cobalt accent on active link; `<SiteFooter />` consistent with dark base.

- [ ] **Step 1: Update header**

Changes:
- Transparent on page load; `backdrop-blur` + `oklch(0.09 0.008 260 / 0.85)` on scroll — same as before but now dark.
- Logo and links: `--foreground` (near-white) text; active link underline in `var(--accent)`.
- CTA button: `var(--accent)` background, `var(--foreground)` text, `clip-b` shape (the diagonal cut replaces a standard pill/rect).
- Mobile menu: dark panel (`var(--background)`), oversized nav links in near-white as before.
- Remove `PROMO_ACTIVE` logic (promo banner will also be updated or hidden on dark site).

- [ ] **Step 2: Update footer**

Footer background is already `bg-charcoal` (now mapped to near-black via token). Replace the border separator with a 1px line of `var(--border)`. Keep all copy, links, and dove logo unchanged. Add cobalt accent `·` between nav items (replace `<span className="text-ivory/20">·</span>` with accent color).

- [ ] **Step 3: Run and verify**

`pnpm dev`. Header transparent on load, blurs on scroll. Dark mobile menu. Footer dark with accent dots.

- [ ] **Step 4: Commit**

```bash
git add src/components/site/header.tsx src/components/site/footer.tsx
git commit -m "feat: dark editorial header with cobalt accent, updated footer"
```

---

### Task 7: Inner Page Card Shapes

**Files:**
- Modify: `src/components/concept/live-work-card.tsx`
- Modify: `src/components/concept/project-card.tsx`

**Interfaces:**
- Produces: image containers that use irregular shapes (alternating clip/blob per card, determined by card index via `index % 3`).

- [ ] **Step 1: Update `live-work-card.tsx`**

Add `index: number` prop. Image wrapper gets `clip-a` when `index % 3 === 0`, `clip-b` when `1`, `clip-c` when `2`. Behind the clip, add an absolutely-positioned `div` filled with `var(--accent)` at `opacity: 0.15` — so the cut reveals a tinted accent panel rather than the page background (making the cut visible).

- [ ] **Step 2: Update `project-card.tsx`**

Same pattern as above but use blob shapes: `blob-b` / `blob-d` / `blob-f` for indices 0/1/2. Inner image is `scale(1.25)` and counter-rotated `−3deg` via `transform`. Wrapper has `overflow: hidden`.

- [ ] **Step 3: Verify at `/work` page**

`pnpm dev`, navigate to `/work`. Cards render with varying shapes. No two adjacent cards share the same shape class. No overflow bleed on mobile.

- [ ] **Step 4: Commit**

```bash
git add src/components/concept/live-work-card.tsx src/components/concept/project-card.tsx
git commit -m "feat: irregular blob/clip shapes on work cards, accent panel behind cuts"
```
