# Veyra — AI Automation for Financial & Healthcare Operations

Static portfolio site built from HTML fragments. Assembles to a
deployable `site/` directory via Node.js — no WordPress or Elementor
dependency required to preview or host.

Production-ready for **Cloudflare Pages**.

---

## Quick Start

```bash
# Install (no dependencies — Node built-ins only)
npm install

# Build the site into site/
npm run build

# Verify (no broken template tokens, no old-brand residue)
npm run check

# Preview locally
npm run preview        # http://localhost:4173
npm run preview -- --port 8080
```

---

## Deploying

### Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `site`
- The build copies `public/_headers` and `public/_redirects` into the
  output root, so security headers, caching, and the 404 fallback are
  applied automatically.
- `wrangler.toml` is included for local previews and CLI deploys via
  Wrangler (`npx wrangler pages deploy site`).

### Local preview with Wrangler (optional)

```bash
npx wrangler pages dev site
```

---

## Folder Structure

```
src/
  00-components/     ← Reusable sections (features, pricing, faq, testimonials)
  02-pages/          ← Page-specific sections
    01-home/
    02-about/
    04-legal/
    05-contact/
    06-services/
    07-case-studies/
    08-misc/         ← 404 page

scripts/
  build.js           ← Static site assembler (Node.js)
  serve.js           ← Zero-dependency preview server
  navbar.html        ← Nav partial (__HOME__ / __ASSETS__ tokens)
  footer.html        ← Footer partial

public/
  _headers           ← Cloudflare Pages security + caching headers
  _redirects         ← Cloudflare Pages 404 fallback

assets/
  img/               ← Veyra logo, favicon

site/                ← Built output (deploy this; gitignored)
```

---

## Building a Page

Pages are defined in `scripts/build.js`. Each page entry maps to a list
of source fragments under `src/`. The assembler:

1. Reads each fragment and strips `<head>` content
2. Extracts inline `<style>` blocks and collapses them into one `<style>`
   block at the bottom of the page
3. Replaces asset paths so they resolve from the `site/` root
4. Wraps everything in the shared head, navbar, and footer

To add a new page, append a row to the `PAGES` array in `scripts/build.js`
and add the corresponding section fragments under `src/`.

---

## Design System

Brand colors: `#532E6F` (primary) · `#7B4FA6` (light) · `#9B6FCC` (glow)
Background: `#0A0A0F` · Cards: `#13111A` / `#1C1828`
Fonts: Cormorant Garamond (display) · DM Sans (body)

---

## Compliance Notes

This site describes AI automation for regulated industries. Copy avoids
absolute compliance claims (no "HIPAA compliant" / "SOC 2 certified").
See `src/02-pages/04-legal/04-security.html` for approved phrasing patterns.