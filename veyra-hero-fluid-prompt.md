Build a full-screen hero section (`#hero`, per `src/02-pages/01-home/01-hero.html`) using React, Tailwind CSS, Framer Motion, and Lucide React icons. Use the project's design tokens from `src/00-tokens.css` — do not introduce new colors, fonts, or class names outside this system. The page is fully mobile-responsive.

---

**BACKGROUND — ANIMATED FLUID (`.gl-hero-fluid-bg`):**
- Full-screen animated fluid/lava-lamp background, absolute inset-0, sitting behind all content, `z-0`. Class: `.gl-hero-fluid-bg`.
- Implementation: canvas-based fluid simulation (WebGL, e.g. a lightweight port of Pavel DoGreat's WebGL-Fluid-Simulation, or a shader using layered Simplex/Perlin noise if a full fluid sim is too heavy).
- Base color: page background `#0A0A0F` (never pure black) — this is both the page `<body>` background and the fluid sim's clear color.
- Fluid blob colors, in order of how much area they should cover:
  - Primary blob color: brand purple `#532E6F`
  - Secondary blob color: light purple `#5E3A82` (same pair used in the CTA gradient, so the fluid reads as an extension of the button color)
  - Highlight/glow blob (smallest, brightest, used sparingly at blob cores): `#9B6FCC` — non-text glow use only, per the AAA contrast rules
  - Blend mode: additive, so overlapping blobs brighten toward the `#9B6FCC` glow tone rather than muddying.
- Motion: slow, ambient, continuous drift — no sharp movement. Blob speed ~0.03–0.08, high viscosity/dissipation so the fluid feels heavy and smoky rather than splashy. Loops indefinitely, autoplay, no user action required.
- Optional interactivity: on pointer move (desktop only), inject a small amount of velocity/dye at the cursor position in the `#9B6FCC` glow tone so the fluid subtly reacts — disabled on touch devices for performance.
- Contrast safety: cap fluid brightness/opacity so all foreground text sitting on top still meets AAA (7:1) against its worst-case background moment — add a fixed `rgba(10,10,15,0.55)` scrim (`#0A0A0F` at 55%) between the fluid canvas and the content layer as a guaranteed floor, rather than relying on the sim never getting too bright.
- Layer a faint fixed dot/grid pattern on top of the fluid+scrim at ~4% `#F5F3FF` opacity, `mix-blend-mode: overlay`, to keep the technical/structured feel over the organic motion.
- Performance: cap canvas resolution (simulate at ~0.5x viewport, upscale via CSS), pause/reduce simulation steps when the tab is not visible (`document.visibilityState`), and provide a static gradient fallback (`linear-gradient(145deg, #1C1828 0%, #13111A 100%)`, the same gradient used for `.gl-feature-card` backgrounds) for `prefers-reduced-motion` and for browsers without WebGL.
- Validate with `node scripts/check-contrast.js` after wiring this up, per the design system's agent rules.

---

**COLOR (from `src/00-tokens.css`):**
- Page background: `#0A0A0F` (never pure black or white, per Agent Rule 8).
- Fluid accent colors: `#532E6F` / `#5E3A82` (brand purple pair) with `#9B6FCC` glow highlights — all non-text UI use.
- Primary text: `#F5F3FF`.
- Secondary/body text: `#B8B0CC`.
- Muted text: `#B0A9C0`.
- Accent **text** (badges, links, the highlighted headline line, gradient-text): `#B892FF` — this is the only purple allowed for actual text, since `#9B6FCC` doesn't clear AAA for text.
- Headline: `#F5F3FF` for the outer lines, `#B892FF` for the highlighted middle line ("Financial & Healthcare").

---

**FONTS:**
- Display / headline: `Cormorant Garamond` (weights 600, 700).
- Body / UI (nav, subtext, buttons, badge): `DM Sans` (weights 400, 500, 600).
- Never substitute other fonts (Agent Rule 4).

---

**LAYOUT (flex column, min-h-screen):**
1. **Nav** — use the canonical `.gl-nav` from `scripts/navbar.html` (sticky, glassmorphic, mobile hamburger) rather than rebuilding nav styles.
2. **Hero content** (centered, vertically and horizontally, flex-1), inside `#hero`.

Use the existing `.gl-nav` component as-is; the only change described here is the `.gl-hero-fluid-bg` sitting behind `#hero`.

---

**HERO CONTENT (centered):**
- Include the standard section header pattern (Agent Rule 5): `.gl-badge` label (e.g. "AI Automation") + `.gl-section-title` + optional `.gl-section-subhead`, or fold the badge into the top of the hero if the existing `01-hero.html` doesn't already use one.
- Max width ~`4xl`–`5xl`, centered horizontally, text-center, padding `px-6`.
- **Headline** (`.gl-hero-title`, Cormorant Garamond 700): three lines:
  - Line 1: "AI Automation for" — `#F5F3FF`
  - Line 2: "Financial & Healthcare" — `#B892FF` (accent text token)
  - Line 3: "Operations" — `#F5F3FF`
  - Font size: `clamp(2.25rem, 6vw, 5rem)`, line-height ~1.05.
- **Subtext** (`.gl-hero-subhead`, DM Sans 400): below headline, max-width `~2xl`, centered. Copy: "Veyra builds AI automation for the operations that keep financial services and healthcare organizations running — patient intake, claims status, invoice reconciliation, and compliance reporting. We turn manual, error-prone workflows into structured, auditable systems." Text: `text-base`, color `#B8B0CC`, line-height relaxed.
- **CTA row:** Two buttons, `flex gap-4`, centered, `mt-8`.
  - Primary: `.gl-btn-primary` — "Explore Our Services", gradient `#532E6F → #5E3A82`, text `#F5F3FF`, `rounded-full`, with `ArrowUpRight` icon (18px) trailing. Hover: `translateY(-2px)` + glow box-shadow using `#9B6FCC` (Agent Rule 6 — never a plain background-color hover).
  - Secondary: `.gl-btn-ghost` — "Request a Demo", transparent with 1px border in `#B0A9C0` at reduced opacity, text `#F5F3FF`, `rounded-full`, no icon. Same translateY + glow hover treatment.

---

**ANIMATIONS (Framer Motion):**

All easing must use the design system's approved curves (Agent Rule 7): `cubic-bezier(0.4,0,0.2,1)` for standard eases, `cubic-bezier(0.34,1.56,0.64,1)` for spring/bounce moments.

1. **Nav fadeDown:** handled by `.gl-nav`'s existing entrance animation — don't re-implement.
2. **Headline reveal:** each of the 3 lines in its own `overflow-hidden` wrapper, sliding from `y: "110%"` to `y: 0`. Delay `0.2 + lineIndex * 0.12`, duration 0.7s, ease `cubic-bezier(0.4,0,0.2,1)`.
3. **Subtext + CTAs fadeUp:** `{ opacity: 0, y: 20 }` → `{ opacity: 1, y: 0 }`, delay starting at `0.7s`, stagger `0.1s` between subtext and each button, duration 0.6s, ease `cubic-bezier(0.4,0,0.2,1)`.
4. **Button hover spring:** the `translateY(-2px)` hover lift on `.gl-btn-primary` / `.gl-btn-ghost` uses `cubic-bezier(0.34,1.56,0.64,1)` for a slight springy overshoot.
5. **Background fluid:** starts rendering immediately on mount, independent of the content stagger — it should already be moving before the text animates in.

---

**RESPONSIVE BREAKPOINTS** (per design system, not standard Tailwind defaults):
- 900px: any multi-column layout in this section (if added later) goes 3→2 col.
- 640px: 2→1 col; nav collapses into `.gl-nav`'s built-in mobile hamburger.
- 480px: form elements (n/a for this hero) stack.
- Headline scales via `clamp()` at all sizes rather than snapping between fixed sizes.
- Reduce fluid simulation resolution/steps further below 640px for battery/perf.

---

**Z-INDEX:** hero content sits above `.gl-hero-fluid-bg` (`z-0` for the fluid, default stacking for content); nav stays at `z-index: 1000` per the site-wide layer convention — don't let the fluid canvas or its scrim exceed that.

---

**NAMING:** all new classes introduced by this component use the `gl-` prefix (`.gl-hero-fluid-bg`, `.gl-hero-title`, `.gl-hero-subhead`), per the project's naming convention. No generic class names like `.hero` or `.bg-fluid`.

---

**DEPENDENCIES:**
- React 18
- Tailwind CSS 3
- framer-motion
- lucide-react (ArrowUpRight icon)
- A WebGL fluid simulation implementation (custom canvas/shader code, or a small dependency-free port) for `.gl-hero-fluid-bg`
- Existing `.gl-nav` / `scripts/navbar.html` component (no new nav code)