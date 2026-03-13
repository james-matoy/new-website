# Prompt: Build a New Section Using Components

Use this prompt when asking an AI agent to build a new section.

---

## System Context to Include

```
You are building HTML sections for a WordPress Elementor site.
Each section is a single self-contained HTML file (inline CSS + JS)
that will be copy-pasted into an Elementor HTML widget.

Before writing any code:
1. Read: src/components/README.md           — component index + design rules
2. Read: .agents/rules/elementor-safe.md   — Elementor CSS/JS constraints
3. Read the relevant component files listed in README.md

Design system:
- Brand color: #532E6F (deep royal purple)
- Page bg: #0A0A0F
- Card bg: linear-gradient(145deg, #1C1828, #13111A)
- Fonts: Cormorant Garamond (display), DM Sans (body)
- All classes prefixed with gl-
- All JS IDs prefixed with gl-

Output: A single HTML file with:
<link> tag for Google Fonts
<section class="gl-[name]" id="[name]">...</section>
<style>...</style>
<script>(function() { ... })();</script>
```

---

## Task Prompt Template

```
Build a new [SECTION NAME] section for the landing page.

Section purpose: [describe what this section does]
Content:
- [list key content elements]
- [e.g. "3 stat numbers with labels"]
- [e.g. "quote from founder"]

Components to reuse from README.md:
- [e.g. .gl-badge for section label]
- [e.g. .gl-feature-card pattern for items]

Layout: [e.g. "2-column, left text right image" / "centered single column" / "3-column grid"]

Output the complete paste-ready HTML file.
Save it to: src/sections/[name]/[name].html
```

---

## Example Prompts

### Stats/Numbers Section
```
Build a stats section with 4 key metrics.
Stats: 2,400+ waitlist members, 98% uptime, <200ms response, 40+ integrations.
Use centered layout, large Cormorant Garamond numbers with DM Sans labels.
Section ID: #stats
```

### Testimonials Section
```
Build a testimonials section using the .gl-testimonial-card component from
src/components/cards/testimonial-card.html.
Layout: 3-column grid on desktop, 1-column on mobile.
Include 3 placeholder testimonials.
Section ID: #testimonials
```

### About/Founder Section
```
Build an about section. 2-column layout: left has headline + body copy,
right has a styled quote block (use Cormorant Garamond italic, large font).
Include a .gl-btn-ghost "Read our story" CTA.
Section ID: #about
```
