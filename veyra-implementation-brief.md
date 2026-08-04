# Veyra — Implementation Brief for Cline

**Source repo:** github.com/james-matoy/veyra
**Brand:** Veyra
**Positioning:** AI Automation VA/Agency for financial services and healthcare operations
**Tagline:** Veyra — AI Automation for Financial & Healthcare Operations

---

## 0. Context for the implementer

This repo currently exists as a library of standalone Elementor/WordPress HTML snippets built for a different brand (Genius Labs AI / Cortexa), hardcoded against `geniuslabsai.io`. It is **not** a deployable site today — there is no build config, no assembled page, and no live URL. This brief converts it into a standalone, deployable portfolio site under the Veyra brand.

Treat this as a rebuild-and-assemble job, not a find-and-replace job. Some sections carry over with copy changes only; some components are unused and need to be either finished and wired in, or deleted.

---

## 1. Recommended stack

Match the approach already used for the Vellora portfolio piece: a static build (Astro or plain HTML/CSS) deployed to a free static host (Cloudflare Pages, Vercel, or similar), producing one shareable URL. Do **not** keep this as Elementor-only fragments — a portfolio piece for job/client hunting needs to be openable in a browser with no WordPress dependency.

---

## 2. Brand & compliance guardrails (apply to ALL copy)

- Brand name: **Veyra**. Do not use "Genius Labs AI," "Cortexa," or "Agent Genius" anywhere in new copy, image alt text, filenames, or metadata.
- Never state or imply a certification/compliance status that hasn't actually been obtained. Banned phrases: "HIPAA compliant," "PCI compliant," "SOC 2 certified," or similar absolute claims.
- Approved phrasing pattern instead: "built with HIPAA-aware data handling practices," "designed around SOC 2-aligned controls," "architected for compliance-heavy environments."
- This applies to the Security and Privacy Policy pages especially — they carry over structurally from the old brand but must be rewritten to avoid overclaiming.

---

## 3. Fix list (technical debt from audit)

Priority order:

1. **Remove all hardcoded `geniuslabsai.io` references** — absolute URLs in footer, legal pages (privacy, terms, cookie, security), and waitlist components. Replace with relative paths or the new Veyra domain once known.
2. **Fix the non-HTTPS image reference** — `waitlist-building-01.html` / `waitlist-building-02.html` / footer.html currently load a logo over `http://`, not `https://`. Replace with a locally hosted Veyra logo asset.
3. **Rewrite `README.md` and `src/00-components/component-index.md`** — both currently describe a `src/sections/`, `src/components/` folder structure that no longer matches the actual `00-/01-/02-` layout. Update to reflect reality (or the new structure if restructured further).
4. **Add document-level `<title>` and `<meta>` tags** (including OG tags) once sections are assembled into real pages — none currently exist anywhere in the repo.
5. **Add a favicon.**
6. **Resolve the `03-` numbering gap** — `02-pages/` jumps from `02-about` to `04-legal` with no `03-` folder. Assign `03-` to the new Services page (see IA below).

---

## 4. Information architecture

### Pages to keep (rewrite copy only)
| Page | Path | Action |
|---|---|---|
| Home | `02-pages/01-home/*` | Rewrite all 6 sections per section-by-section guidance below |
| About | `02-pages/02-about/*` | Rewrite "Who We Are" and "Company Background" for Veyra founding story |
| Privacy Policy | `02-pages/04-legal/01-privacy-policy.html` | Rewrite for Veyra, apply compliance guardrails |
| Terms of Service | `02-pages/04-legal/02-terms-of-service.html` | Rewrite for Veyra |
| Cookie Policy | `02-pages/04-legal/03-cookie-policy.html` | Rewrite for Veyra |
| Security | `02-pages/04-legal/04-security.html` | Rewrite carefully — this is now a genuine differentiator page, apply compliance guardrails strictly |

### Pages to build new (numbering: insert as `03-services`)
| Page | Source components | Notes |
|---|---|---|
| Services / Solutions | `00-components/pricing.html`, `00-components/features.html` | Rewrite both — currently generic SaaS boilerplate ("AI-Powered Drafts," "One-Click Deploy"). Replace with Veyra service tiers and named capabilities relevant to finance/healthcare ops automation |
| Contact | net new | Needed for both client and employer conversion — currently missing entirely |
| Case Studies / Portfolio | net new | Even 1-2 sample workflow breakdowns (e.g. "Patient intake automation," "Invoice reconciliation pipeline") substantially improve hireability credibility |

### Home page — add missing sections
| Section | Status | Action |
|---|---|---|
| Testimonials | Referenced in old docs as "pending," never built | Build using `00-components/cards/testimonial.html` — needs real or placeholder-labeled content |
| FAQ | Component exists (`00-components/faq.html`), unused | Wire in, rewrite for compliance-adjacent objections (data residency, access control, human-in-the-loop) |

### Components to finish and wire in
- `00-components/chatbot/chatbot.html` ("Chat with Aria") — either rebrand and finish as a lead-capture widget, or remove. Don't leave unfinished.
- `00-components/waitlist/*` (3 variants) — only keep if Veyra will actually run a waitlist/early-access flow. If not, delete rather than leave orphaned.
- `00-components/dividers/section-divider.html` — use between dense sections per original design intent.

---

## 5. Section-by-section copy direction (Home page)

| Section | File | Current | Direction |
|---|---|---|---|
| Hero | `01-hero.html` | "AI Software That Runs the Modern Business" | Name financial services + healthcare explicitly. Lead with a specific operational pain (intake, claims, reconciliation, compliance reporting), not generic "modern business" language |
| About (home) | `02-about.html` | Generic "What We Build" | Frame as modular automation for regulated operations |
| Practical AI | `03-practical-ai.html` | Generic use cases | 2-3 concrete workflows per vertical: e.g. patient intake automation, invoice reconciliation, claims status tracking, compliance reporting |
| Platforms | `04-platforms.html` | Generic SaaS/ERP/CRM logos | Replace with tools this audience actually runs: EHR systems, QuickBooks/Xero, claims clearinghouses, practice management software |
| Why Adopt | `05-why-adopt.html` | Generic ROI/efficiency | Reframe around audit-readiness, error reduction, and compliance overhead reduction — not just speed |
| CTA | `06-cta-bring-ai.html` | Generic "Bring AI" | Keep structure, update copy and button destination to point to new Contact page |

---

## 6. Design system — unchanged

Keep the existing token system as-is (no brand reason to change it):
- Colors: `#532E6F` / `#7B4FA6` / `#9B6FCC` / `#0A0A0F` background / `#13111A`, `#1C1828` surfaces
- Fonts: Cormorant Garamond (display), DM Sans (body)
- Class prefix: `gl-` — **decide whether to rename to a `vy-` prefix for the new brand or keep `gl-` for now to minimize rework.** Flag this decision back rather than assuming.

---

## 7. Suggested execution order for Cline

1. Fix technical debt items (Section 3) first — these are brand-agnostic and unblock everything else.
2. Rebuild the site as an assembled, deployable page (not just fragments).
3. Rewrite Home page copy section-by-section (Section 5).
4. Rewrite About + legal/security pages under compliance guardrails (Section 2).
5. Build the new Services and Contact pages.
6. Wire in Testimonials and FAQ.
7. Decide fate of chatbot and waitlist components (finish or delete) — don't leave orphaned.
8. Deploy and get a live URL.
