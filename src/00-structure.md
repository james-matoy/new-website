# Veyra — Site Structure & Content Strategy

> This document describes the **assembled** site as produced by
> `scripts/build.js`. It supersedes the original landing-page-only plan.

---

## Pages (assembled by `scripts/build.js`)

| Page | Output file | Source fragments |
|---|---|---|
| Home | `site/index.html` | `02-pages/01-home/*` + `00-components/faq.html` |
| Services | `site/services.html` | `02-pages/06-services/*` |
| About | `site/about.html` | `02-pages/02-about/*` |
| Contact | `site/contact.html` | `02-pages/05-contact/*` |
| Case Studies | `site/case-studies.html` | `02-pages/07-case-studies/*` |
| Privacy Policy | `site/privacy-policy.html` | `02-pages/04-legal/01-privacy-policy.html` |
| Terms of Service | `site/terms-of-service.html` | `02-pages/04-legal/02-terms-of-service.html` |
| Cookie Policy | `site/cookie-policy.html` | `02-pages/04-legal/03-cookie-policy.html` |
| Security | `site/security.html` | `02-pages/04-legal/04-security.html` |

---

## Home page section order

| Order | Section | Fragment | ID |
|---|---|---|---|
| 1 | Navbar | `scripts/navbar.html` | `#gl-nav` |
| 2 | Hero | `02-pages/01-home/01-hero.html` | `#hero` |
| 3 | About (home) | `02-pages/01-home/02-about.html` | `#about` |
| 4 | Practical AI | `02-pages/01-home/03-practical-ai.html` | `#practical-ai` |
| 5 | Platforms | `02-pages/01-home/04-platforms.html` | `#platforms` |
| 6 | Why Adopt | `02-pages/01-home/05-why-adopt.html` | `#why-adopt` |
| 7 | FAQ | `00-components/faq.html` | `#faq` |
| 8 | CTA | `02-pages/01-home/06-cta-bring-ai.html` | `#bring-ai` |
| 9 | Footer | `scripts/footer.html` | `#footer` |

---

## Services page section order

| Order | Section | Fragment |
|---|---|---|
| 1 | Navbar | `scripts/navbar.html` |
| 2 | Features / Capabilities | `02-pages/06-services/01-features.html` |
| 3 | Pricing | `02-pages/06-services/02-pricing.html` |
| 4 | FAQ | `02-pages/06-services/03-faq.html` |
| 5 | Footer | `scripts/footer.html` |

---

## About page section order

| Order | Section | Fragment |
|---|---|---|
| 1 | Navbar | `scripts/navbar.html` |
| 2 | Who We Are | `02-pages/02-about/01-who-we-are.html` |
| 3 | Company Background | `02-pages/02-about/02-company-background.html` |
| 4 | Footer | `scripts/footer.html` |

---

## Contact page

| Order | Section | Fragment |
|---|---|---|
| 1 | Navbar | `scripts/navbar.html` |
| 2 | Contact | `02-pages/05-contact/01-contact.html` |
| 3 | Footer | `scripts/footer.html` |

---

## Case Studies page

| Order | Section | Fragment |
|---|---|---|
| 1 | Navbar | `scripts/navbar.html` |
| 2 | Case Studies | `02-pages/07-case-studies/01-case-studies.html` |
| 3 | Footer | `scripts/footer.html` |

---

## Legal pages

Each legal page is a single fragment wrapped in the shared navbar + footer:

| Page | Fragment |
|---|---|
| Privacy Policy | `02-pages/04-legal/01-privacy-policy.html` |
| Terms of Service | `02-pages/04-legal/02-terms-of-service.html` |
| Cookie Policy | `02-pages/04-legal/03-cookie-policy.html` |
| Security | `02-pages/04-legal/04-security.html` |

---

## Navbar

- **Logo:** Veyra logo + wordmark.
- **Links:** Services, Platforms, About, Case Studies.
- **Primary CTA:** "Get Started" → `contact.html`.
- **Mobile:** Hamburger drawer with the same links + CTA.

---

## Footer

- **Brand column:** Veyra logo, tagline, social links.
- **Nav columns:** Services, Company, Legal.
- **Bottom bar:** © 2026 Veyra · Davao City, Philippines.