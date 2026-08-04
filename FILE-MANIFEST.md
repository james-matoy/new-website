# Veyra — File & Folder Manifest (Current State)

> **Purpose:** Single source of truth for the current state of this repo.
> Updated **2026-08-03** after the cleanup. Only files that currently exist
> are listed.
>
> **Legend**
> - **RETAIN** — keep as-is (or keep, will be regenerated)
> - **DECIDE** — still present but needs a business/feature decision

---

## Root

| Path | Status | Notes |
|---|---|---|
| `README.md` | RETAIN | Project readme; documents the build, folder structure, design system, and compliance notes. |
| `veyra-implementation-brief.md` | RETAIN | Required planning doc for the Veyra rebuild; keep as reference. |
| `FILE-MANIFEST.md` | RETAIN | This file. |
| `.gitignore` | RETAIN | Ignores `create-structure.bat`, `site/` (build output), and `node_modules/`. |

---

## `assets/` (source assets)

| Path | Status | Notes |
|---|---|---|
| `assets/img/favicon.svg` | RETAIN | Referenced in assembled `<head>` as `assets/img/favicon.svg`. Copied into `site/` by build. |
| `assets/img/veyra-logo.svg` | RETAIN | Used by navbar/footer/OG-image. Copied into `site/` by build. |

---

## `src/` (source fragments)

### `src/00-tokens.css`

| Path | Status | Notes |
|---|---|---|
| `src/00-tokens.css` | DECIDE | **Never referenced** — no `<link>`, no `@import`, no build-script read. Color/font tokens are hardcoded inline in fragments. Either (a) wire it into `assemble()` in `build.js` and refactor fragments to use the CSS variables, or (b) keep as documentation-only. Do not leave it half-referenced. |

### `src/00-structure.md`

| Path | Status | Notes |
|---|---|---|
| `src/00-structure.md` | RETAIN | Documents the actual assembled IA: all 9 pages, home/services/about/contact/case-studies/legal section orders, navbar, and footer. |

### `src/00-components/`

| Path | Status | Notes |
|---|---|---|
| `src/00-components/component-index.md` | RETAIN | Component reference for AI agents; lists canonical implementations and agent rules. |

### `src/02-pages/`

| Path | Status | Notes |
|---|---|---|
| `src/02-pages/01-home/01-hero.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/01-home/02-about.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/01-home/03-practical-ai.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/01-home/04-platforms.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/01-home/05-why-adopt.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/01-home/06-cta-bring-ai.html` | RETAIN | Assembled into `index.html`. |
| `src/02-pages/02-about/01-who-we-are.html` | RETAIN | Assembled into `about.html`. |
| `src/02-pages/02-about/02-company-background.html` | RETAIN | Assembled into `about.html`. |
| `src/02-pages/04-legal/01-privacy-policy.html` | RETAIN | Assembled into `privacy-policy.html`. Verify copy against compliance guardrails. |
| `src/02-pages/04-legal/02-terms-of-service.html` | RETAIN | Assembled into `terms-of-service.html`. |
| `src/02-pages/04-legal/03-cookie-policy.html` | RETAIN | Assembled into `cookie-policy.html`. |
| `src/02-pages/04-legal/04-security.html` | RETAIN | Assembled into `security.html`; key differentiator page per the brief — guardrail-sensitive copy. |
| `src/02-pages/05-contact/01-contact.html` | RETAIN | Assembled into `contact.html`. |
| `src/02-pages/06-services/01-features.html` | RETAIN | **Canonical** features section (assembled into `services.html`). |
| `src/02-pages/06-services/02-pricing.html` | RETAIN | **Canonical** pricing section. |
| `src/02-pages/06-services/03-faq.html` | RETAIN | **Canonical** FAQ section; also used on the home page (see `build.js` `HOME_SECTIONS`). |
| `src/02-pages/07-case-studies/01-case-studies.html` | RETAIN | Assembled into `case-studies.html`. |

---

## `scripts/` (build tooling & shared partials)

| Path | Status | Notes |
|---|---|---|
| `scripts/build.js` | RETAIN | **Active** builder (README-cited, Node). Only supported build path. `HOME_SECTIONS` FAQ points to `02-pages/06-services/03-faq.html`. |
| `scripts/navbar.html` | RETAIN | **Active** nav partial consumed by `build.js` (`renderPartial('navbar.html', …)`). |
| `scripts/footer.html` | RETAIN | **Active** footer partial consumed by `build.js`. |

---

## `site/` (built output)

| Path | Status | Notes |
|---|---|---|
| `site/` (entire folder) | RETAIN (regenerate) | Deployable build output produced by `node scripts/build.js`. Gitignored. Rebuild before every deploy. |
| `site/about.html` … `site/terms-of-service.html` (9 pages) | RETAIN (regenerate) | Generated pages. Update by editing `src/` fragments + partials, then re-running the build. |
| `site/assets/` | RETAIN (regenerate) | Copy of `assets/` made by the build (`cpSync`). Never edit directly. |

---

## Current repo structure

```
veyra/
  .gitignore
  FILE-MANIFEST.md
  README.md
  veyra-implementation-brief.md
  assets/
    img/
      favicon.svg
      veyra-logo.svg
  scripts/
    build.js
    navbar.html
    footer.html
  src/
    00-structure.md
    00-tokens.css
    00-components/
      component-index.md
    02-pages/
      01-home/   (01-hero … 06-cta-bring-ai)
      02-about/  (01-who-we-are, 02-company-background)
      04-legal/  (01-privacy-policy … 04-security)
      05-contact/ (01-contact)
      06-services/ (01-features, 02-pricing, 03-faq)
      07-case-studies/ (01-case-studies)
  site/          ← built output (gitignored)
```

---

## Verification

- `node scripts/build.js --check` → **Built 9 pages into site / CHECK OK: no template tokens or brand residue found.** (verified 2026-08-03 after cleanup)
- Active-build dependency chain (do NOT delete): `scripts/build.js` → `scripts/navbar.html`, `scripts/footer.html`, `src/02-pages/*` (all listed fragments), `assets/img/*`.
- Every `src/02-pages/` fragment referenced by `build.js` `PAGES`/`LEGAL_SECTIONS` exists on disk.