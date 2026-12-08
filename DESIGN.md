# DESIGN.md — Yonah Studios (`yonahstudios.com`)

## 1. Brand & Aesthetic Direction
- **Identity:** Yonah Studios — Remote Brand, Web & Motion Studio (Zimbabwe, South Africa & Worldwide).
- **Core Philosophy:** "We make work that outlasts the brief." Craft over decoration. Outcomes over outputs. Less, done better.
- **Visual Persona:** Quiet Luxury meets Swiss Editorial Grid. Tactile paper-like light mode paired with a gallery-grade obsidian dark mode. No generic SaaS gradients, drop shadows, or decorative bloat.

---

## 2. Theme Architecture & Color Tokens
Implement a zero-flash theme switcher (`data-theme="light" | "dark"`) persisted in `localStorage` and synced to CSS custom properties.

### Light Mode ("Alabaster Editorial" — Default)
- `--bg-primary`: `#F6F5F1` (Warm unbleached stone/paper)
- `--bg-secondary`: `#EDEBE4` (Subtle recessed surface for cards & hover states)
- `--bg-elevated`: `#FFFFFF` (Pure gallery white for modals & active drawers)
- `--text-primary`: `#141413` (Deep charcoal ink — never pure `#000000`)
- `--text-secondary`: `#5C5A55` (Muted warm slate for body copy)
- `--text-muted`: `#8C8982` (Metadata, indices, and captions)
- `--border-hairline`: `rgba(20, 20, 19, 0.12)` (`1px` structural grid rules)
- `--accent-primary`: `#141413` (High-contrast ink buttons)
- `--accent-highlight`: `#B85D3B` (Warm terracotta earth accent — subtle nod to Southern Africa)

### Dark Mode ("Gallery Obsidian")
- `--bg-primary`: `#0D0D0C` (Deep matte obsidian)
- `--bg-secondary`: `#161614` (Elevated charcoal surface)
- `--bg-elevated`: `#1F1F1C` (Interactive drawer & modal surface)
- `--text-primary`: `#F3F2EE` (Warm off-white — prevents halation)
- `--text-secondary`: `#A3A098` (Soft warm gray for editorial body text)
- `--text-muted`: `#696761` (Subtle indices and timestamps)
- `--border-hairline`: `rgba(243, 242, 238, 0.12)` (`1px` structural grid rules)
- `--accent-primary`: `#F3F2EE` (Inverted alabaster buttons)
- `--accent-highlight`: `#D47855` (Luminous terracotta highlight for dark surfaces)

---

## 3. Typography System
- **Display Serif (`--font-display`):** `Instrument Serif` — Tight tracking: `-0.03em`, line-height: `1.02`. Hero headlines and case study titles.
- **Body Sans (`--font-sans`):** `Plus Jakarta Sans` — Tracking: `-0.01em`, line-height: `1.55`. Descriptions, capabilities, and UI controls.
- **Technical Mono (`--font-mono`):** `JetBrains Mono` — Uppercase, tracking: `0.08em`, size: `0.75rem`. Indices (`01`, `02`), status tags (`LIVE SITE`, `STUDIO CONCEPT`), location markers (`ZW · ZA · REMOTE`).

### Fluid Type Scale
- **Hero H1:** `clamp(2.75rem, 6.5vw, 6.25rem)`
- **Section H2:** `clamp(2rem, 4vw, 3.75rem)`
- **Project Title H3:** `clamp(1.5rem, 2.5vw, 2.25rem)`
- **Body Lead:** `clamp(1.125rem, 1.4vw, 1.35rem)`
- **Body Default:** `1rem` (`16px`)

---

## 4. Layout, Grid & Spacing Rules
- **Grid Structure:** 12-column architectural grid with visible `1px solid var(--border-hairline)` dividers on key editorial sections.
- **Container Max-Width:** `1440px` with fluid side gutters (`clamp(1.25rem, 4vw, 3.5rem)`).
- **Vertical Rhythm:** Generous negative space between sections (`clamp(5rem, 10vw, 9rem)`).
- **Border Radius:** Strictly minimal (`0px` to `4px` on imagery and containers; `9999px` pill radius reserved exclusively for primary CTAs and the Theme Switcher toggle).

---

## 5. Motion & Interaction Choreography
- **Easing Curve:** Custom cubic-bezier `[0.16, 1, 0.3, 1]` (fast, confident entry with a long, weighted settle).
- **Theme Switcher Transition:** Smooth `350ms ease` cross-fade on `background-color`, `color`, and `border-color`.
- **Selected Work Hover:** Subtle scale `scale(1.03)` over `700ms` on imagery.
- **Scroll Reveals:** Masked line-by-line text reveals (`translateY(100%)` to `0%`) triggered at `15%` viewport intersection. Never bounce or overshoot.
- **Performance Guardrail:** Respect `prefers-reduced-motion`. Animate only `transform` and `opacity`.

---

## 6. Component Signatures
1. **Navigation Header:** Sticky minimal bar with `backdrop-filter: blur(12px)`, wordmark left, nav center, `[Theme Switcher] + [Start a Project →]` right.
2. **Work Index Filter:** Minimal tab bar — `All Work`, `Live Sites`, `Studio Concepts` without full-page reloads.
3. **Disciplines Accordion:** Interactive numbered rows `01`–`07` grouped under Brand, Web & Product, Growth & Motion.
4. **Sticky Manifesto:** Two-column split — left column pinned, right scrolls through 3 philosophy pillars.
5. **Conversion Footer:** High-contrast closing block with WhatsApp and Start a Project CTAs, plus live CAT clock.
