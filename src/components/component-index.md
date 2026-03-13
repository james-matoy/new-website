# Component Index — Agent Reference

> **FOR AI AGENTS**: Before writing any HTML for this project, read this file in full.
> Every component listed here has a canonical implementation.
> You MUST use these instead of writing new styles from scratch.

---

## Design System Foundation

| Token File | Path | Use For |
|---|---|---|
| Design Tokens | `src/components/styles/tokens.css` | All CSS variables — colors, fonts, spacing, shadows |

**Color Quick Reference**
- Brand purple: `#532E6F`
- Light purple: `#7B4FA6`
- Glow accent: `#9B6FCC`
- Page background: `#0A0A0F`
- Surface (cards): `#13111A`
- Elevated surface: `#1C1828`
- Primary text: `#F5F3FF`
- Secondary text: `#B8B0CC`
- Muted text: `#6E667A`

**Fonts** (import from Google Fonts)
- Display / headlines: `Cormorant Garamond` (600, 700)
- Body / UI: `DM Sans` (400, 500, 600)
- Mono (code only): `JetBrains Mono`

---

## Components — Canonical Implementations

### Navigation
| Component | Path | Class | Notes |
|---|---|---|---|
| Main nav | `src/components/menu/nav.html` | `.gl-nav` | Sticky, glassmorphic, mobile hamburger |

### Buttons
| Component | Path | Class | When to Use |
|---|---|---|---|
| Primary button | `src/components/buttons/btn-primary.html` | `.gl-btn-primary` | Main CTA actions |
| Ghost button | `src/components/buttons/btn-ghost.html` | `.gl-btn-ghost` | Secondary actions only |

**Button size modifiers**: add `.sm` or `.lg` to the class

### Cards
| Component | Path | Class | When to Use |
|---|---|---|---|
| Feature card | `src/components/cards/feature-card.html` | `.gl-feature-card` | Features, benefits grids |
| Feature card (highlighted) | same file | `.gl-feature-card.highlighted` | ONE per grid, key differentiator |
| Testimonial card | `src/components/cards/testimonial-card.html` | `.gl-testimonial-card` | Social proof grids |
| Pricing card (standard) | `src/components/cards/pricing-card.html` | `.gl-pricing-card.standard` | Non-featured pricing tiers |
| Pricing card (featured) | same file | `.gl-pricing-card.featured` | ONE per pricing grid |

### Badges & Labels
| Component | Path | Class | When to Use |
|---|---|---|---|
| Default badge | `src/components/badges/badge.html` | `.gl-badge` | Section labels, tags |
| Success badge | same file | `.gl-badge.success` | Positive status indicators |
| Announce banner | same file | `.gl-badge.announce` | Hero announcement strip |

### Dividers
| Component | Path | Class | When to Use |
|---|---|---|---|
| Simple line | `src/components/dividers/section-divider.html` | `.gl-divider` | Between dense sections |
| Fade rule | same file | `.gl-divider.fade` | Standard section break |
| Glow rule | same file | `.gl-divider.glow` | Emphasis break before CTA |

---

## Sections — Page Assembly Order

Paste these into Elementor HTML blocks in this order:

| Order | Section | Path | ID |
|---|---|---|---|
| 1 | Navigation | `src/components/menu/nav.html` | `#gl-nav` |
| 2 | Hero | `src/sections/hero/hero.html` | `#hero` |
| 3 | Features | `src/sections/features/features.html` | `#features` |
| 4 | Testimonials | `src/sections/testimonials/` *(pending)* | `#testimonials` |
| 5 | Pricing | `src/sections/pricing/pricing.html` | `#pricing` |
| 6 | About | `src/sections/about/` *(pending)* | `#about` |
| 7 | FAQ | `src/sections/faq/faq.html` | `#faq` |
| 8 | CTA / Waitlist | `src/sections/cta/cta.html` | `#waitlist` |
| 9 | Footer | `src/sections/footer/footer.html` | `#footer` |

---

## Naming Conventions

All classes use the `gl-` prefix (Genius Labs).

Pattern: `gl-[component]-[element]--[modifier]`

Examples:
- `.gl-feature-card` — base component
- `.gl-feature-card-title` — child element
- `.gl-feature-card.highlighted` — state modifier

**Never use generic class names** like `.card`, `.btn`, `.hero`.
Always prefix with `gl-` to avoid Elementor/WordPress conflicts.

---

## Agent Rules

1. **Read a component file before using its pattern.** The source file is the spec.
2. **Never create a new button style.** Use `.gl-btn-primary` or `.gl-btn-ghost`.
3. **Never write a new card background.** Use `background: linear-gradient(145deg, #1C1828 0%, #13111A 100%)`.
4. **Never use fonts other than** Cormorant Garamond (display) and DM Sans (body).
5. **Every section must have** a section header with `.gl-badge` label + `.gl-section-title` + `.gl-section-subhead`.
6. **Hover states must use** `transform: translateY(-Xpx)` + box-shadow glow — never background color change alone.
7. **All animations must use** `cubic-bezier(0.4,0,0.2,1)` for standard or `cubic-bezier(0.34,1.56,0.64,1)` for spring.
8. **Background on all sections:** `#0A0A0F` — do not use pure black or white.
9. **Responsive breakpoints:** 900px (3→2 col), 640px (2→1 col), 480px (stack forms).
10. **Z-index layers:** nav = 1000, modals = 2000, tooltips = 3000.
