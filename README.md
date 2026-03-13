# my-landing-page

Elementor HTML block library for [Your Site Name].
Each section is a self-contained, paste-ready HTML file with inline CSS and JS.

---

## Quick Start

1. Find the section you need in `src/sections/`
2. Open the `.html` file
3. Copy the entire contents
4. In Elementor, add an **HTML widget** and paste

That's it.

---

## Folder Structure

```
src/
  components/        ← Reusable patterns (read README.md inside)
    styles/          ← Design tokens (colors, fonts, spacing)
    menu/            ← Navigation
    buttons/         ← btn-primary, btn-ghost
    cards/           ← feature-card, testimonial-card, pricing-card
    badges/          ← badge, announce banner
    dividers/        ← section separators

  sections/          ← Full page sections (paste-ready)
    hero/
    features/
    pricing/
    testimonials/
    faq/
    cta/
    about/
    footer/

.agents/
  rules/             ← Elementor-safe CSS/JS rules for AI agents
  prompts/           ← Prompt templates for building new sections

assets/
  img/               ← Optimized images before WP upload
  svg/               ← Raw SVG for inline use

references/
  copy/              ← Approved copy drafts
  specs/             ← Design specs, brand guidelines
```

---

## Page Assembly Order

| # | Block | Section File |
|---|---|---|
| 1 | Nav | `components/menu/nav.html` |
| 2 | Hero | `sections/hero/hero.html` |
| 3 | Features | `sections/features/features.html` |
| 4 | Testimonials | `sections/testimonials/` |
| 5 | Pricing | `sections/pricing/pricing.html` |
| 6 | About | `sections/about/` |
| 7 | FAQ | `sections/faq/faq.html` |
| 8 | CTA | `sections/cta/cta.html` |
| 9 | Footer | `sections/footer/footer.html` |

---

## Git Workflow

### Solo (now)

```
main   ← stable, paste-ready only
dev    ← active work
```

Work on `dev`. Merge to `main` only when tested in Elementor.

```bash
git checkout dev
# make changes
git add .
git commit -m "update: hero — revised headline"
git checkout main
git merge dev
git push
```

### Team (when you add collaborators)

Branch naming:
```
section/hero-v2
fix/pricing-mobile-overflow
component/new-stat-card
```

Commit convention:
```
add:      new section or component
update:   revision to existing
fix:      bug, layout, or conflict fix
refactor: restructure without behavior change
```

Pull request rule: **all PRs must be reviewed before merging to `main`**.

---

## Design System

See `src/components/README.md` for the full component index.

Brand colors: `#532E6F` (primary) · `#7B4FA6` (light) · `#9B6FCC` (glow)
Background: `#0A0A0F` · Cards: `#13111A` / `#1C1828`
Fonts: Cormorant Garamond (display) · DM Sans (body)

---

## For AI Agents

Read these files before writing any code:
1. `src/components/README.md` — component index and naming rules
2. `.agents/rules/elementor-safe.md` — Elementor constraints
3. `.agents/prompts/build-section.md` — how to build new sections
