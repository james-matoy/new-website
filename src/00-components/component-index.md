# Component Index — Veyra Reference

> **FOR AI AGENTS**: Before writing any HTML for this project, read this file in full.
> Every component listed here has a canonical implementation.
> You MUST use these instead of writing new styles from scratch.

---

## Design System Foundation

| Token File | Path | Use For |
|---|---|---|
| Design Tokens | `src/00-tokens.css` | All CSS variables — colors, fonts, spacing, shadows |

**Color Quick Reference** (WCAG AAA — all text pairs ≥ 7:1 on their real backgrounds)
- Brand purple: `#532E6F`
- Light purple (CTA gradient end): `#5E3A82`
- Glow accent (non-text only): `#9B6FCC`
- Accent text (badges, links, labels, gradient-text): `#B892FF`
- Page background: `#0A0A0F`
- Surface (cards): `#13111A`
- Elevated surface: `#1C1828`
- Primary text: `#F5F3FF`
- Secondary text: `#B8B0CC`
- Muted text: `#B0A9C0`

> **AAA contrast rules**
> - Text must reach **7:1** on its background (large text ≥ 4.5:1).
> - `#9B6FCC` is reserved for **non-text** UI (SVG strokes, toggle thumbs, glows, borders) which only needs 3:1 (WCAG 1.4.11). Never use it for text.
> - Use `#B892FF` for any purple **text** (badges, links, labels, gradient-text stops).
> - Use `#B0A9C0` for muted/footnote text (replaces the old `#6E667A` / `#9891A6` / `#8A8299` / `#3A3545`).
> - CTA / primary buttons: gradient `#532E6F → #5E3A82` with `#F5F3FF` text (7.97:1 at the lightest stop).
> - Validate with `node scripts/check-contrast.js` after any color change.

**Fonts** (import from Google Fonts)
- Display / headlines: `Cormorant Garamond` (600, 700)
- Body / UI: `DM Sans` (400, 500, 600)

---

## Components — Canonical Implementations

### Navigation
| Component | Path | Class | Notes |
|---|---|---|---|
| Main nav | `scripts/navbar.html` | `.gl-nav` | Sticky, glassmorphic, mobile hamburger |

### Footer
| Component | Path | Class | Notes |
|---|---|---|---|
| Site footer | `scripts/footer.html` | `.gl-footer` | Logo, nav columns, legal links, copyright |

### Accordion
| Component | Path | Class | When to Use |
|---|---|---|---|
| FAQ accordion | `src/00-components/faq.html` | `.gl-faq` | FAQ sections, compliance Q&A |

### Services sections
| Component | Path | Class | When to Use |
|---|---|---|---|
| Features / Capabilities | `src/02-pages/06-services/01-features.html` | `.gl-feature-card` | Services page capabilities grid |
| Pricing | `src/02-pages/06-services/02-pricing.html` | `.gl-pricing-card` | Services page pricing tiers |
| FAQ | `src/02-pages/06-services/03-faq.html` | `.gl-faq` | Services page FAQ |

---

## Sections — Page Assembly Order

Pages are assembled by `scripts/build.js` from fragments under `src/`.

| Order | Section | Path | ID |
|---|---|---|---|
| 1 | Navigation | `scripts/navbar.html` | `#gl-nav` |
| 2 | Hero | `src/02-pages/01-home/01-hero.html` | `#hero` |
| 3 | About (home) | `src/02-pages/01-home/02-about.html` | `#about` |
| 4 | Practical AI | `src/02-pages/01-home/03-practical-ai.html` | `#practical-ai` |
| 5 | Platforms | `src/02-pages/01-home/04-platforms.html` | `#platforms` |
| 6 | Why Adopt | `src/02-pages/01-home/05-why-adopt.html` | `#why-adopt` |
| 7 | FAQ | `src/00-components/faq.html` | `#faq` |
| 8 | CTA | `src/02-pages/01-home/06-cta-bring-ai.html` | `#bring-ai` |
| 9 | Footer | `scripts/footer.html` | `#footer` |

---

## Naming Conventions

All classes use the `gl-` prefix.

Pattern: `gl-[component]-[element]--[modifier]`

Examples:
- `.gl-feature-card` — base component
- `.gl-feature-card-title` — child element
- `.gl-feature-card.highlighted` — state modifier

**Never use generic class names** like `.card`, `.btn`, `.hero`.
Always prefix with `gl-` to avoid conflicts.

---

## Agent Rules

1. **Read a component file before using its pattern.** The source file is the spec.
2. **Never create a new button style.** Use `.gl-btn-primary` or `.gl-btn-ghost` (defined inline in `01-hero.html` / `06-cta-bring-ai.html`).
3. **Never write a new card background.** Use `background: linear-gradient(145deg, #1C1828 0%, #13111A 100%)`.
4. **Never use fonts other than** Cormorant Garamond (display) and DM Sans (body).
5. **Every section must have** a section header with `.gl-badge` label + `.gl-section-title` + `.gl-section-subhead`.
6. **Hover states must use** `transform: translateY(-Xpx)` + box-shadow glow — never background color change alone.
7. **All animations must use** `cubic-bezier(0.4,0,0.2,1)` for standard or `cubic-bezier(0.34,1.56,0.64,1)` for spring.
8. **Background on all sections:** `#0A0A0F` — do not use pure black or white.
9. **Responsive breakpoints:** 900px (3→2 col), 640px (2→1 col), 480px (stack forms).
10. **Z-index layers:** nav = 1000, modals = 2000, tooltips = 3000.
11. **Colors must meet WCAG AAA (7:1 for text).** Use only the palette in the Color Quick Reference. Text: `#F5F3FF` / `#B8B0CC` / `#B0A9C0` / `#B892FF`. Non-text UI may use `#9B6FCC`. Never reintroduce `#6E667A`, `#9891A6`, `#8A8299`, `#3A3545`, or `#7B4FA6` for text/buttons. Run `node scripts/check-contrast.js` after any color change.

---

## Compliance Notes

This site describes AI automation for regulated industries.
Copy avoids absolute compliance claims (no "HIPAA compliant" / "SOC 2 certified").
See `src/02-pages/04-legal/04-security.html` for approved phrasing patterns.