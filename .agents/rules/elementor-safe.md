---
trigger: manual
---

# Elementor-Safe CSS/JS Rules

> Rules for AI agents writing code for this project.
> Elementor has specific quirks that will break standard CSS/JS patterns.
> Follow these without exception.

---

## CSS Rules

### Scoping & Specificity

**ALWAYS** scope all CSS to a section wrapper class:
```css
/* CORRECT */
.gl-hero .gl-btn-primary { ... }

/* WRONG — will bleed into other Elementor widgets */
.gl-btn-primary { ... }
```

**NEVER** use `:root` variables in pasted HTML blocks. Elementor does not guarantee CSS cascade from custom CSS. **Always inline the values** or repeat the `:root` block at the top of each HTML widget's `<style>` tag.

**NEVER** use `!important` unless overriding a known Elementor conflict. Document any `!important` usage with a comment.

### What Elementor Overrides
Elementor applies its own styles to these — always override explicitly:
- `*` box-sizing
- `h1, h2, h3, h4` font and margin
- `a` color and text-decoration
- `button` padding, background, border
- `ul, li` list-style and padding
- `p` margin

Add resets at the top of each section's `<style>` block:
```css
.gl-[section] *, .gl-[section] *::before, .gl-[section] *::after {
  box-sizing: border-box;
}
.gl-[section] h1, .gl-[section] h2, .gl-[section] h3 {
  margin: 0; padding: 0;
}
.gl-[section] a { text-decoration: none; }
.gl-[section] ul { list-style: none; padding: 0; margin: 0; }
.gl-[section] p { margin: 0; }
```

### Fonts

**DO NOT** rely on `@import` inside `<style>` tags — Elementor may not honor it.
Use this instead at the top of every section:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```
Or add the fonts once via **Elementor → Custom CSS** or the theme's `<head>`.

### Animations

**SAFE**: CSS `animation`, `transition`, `transform`, `opacity`
**SAFE**: CSS `@keyframes`
**UNSAFE**: CSS `position: fixed` on anything except nav (conflicts with Elementor sections)
**UNSAFE**: `overflow: hidden` on `<body>` — use the section wrapper instead

### Layout

**NEVER** use `100vw` width — causes horizontal scrollbar in Elementor.
Use `100%` or `max-width` with `margin: 0 auto`.

**NEVER** set `min-height: 100vh` on sections other than hero — breaks Elementor's vertical layout.

---

## JavaScript Rules

### Scoping

**ALWAYS** wrap JS in an IIFE to prevent global scope pollution:
```js
(function() {
  // your code here
})();
```

**NEVER** use `var` at the global level. Always `var` inside IIFE or use `const`/`let`.

### DOM Selection

**ALWAYS** use IDs (not classes) for JS-targeted elements to avoid collisions:
```js
// CORRECT
var toggle = document.getElementById('gl-nav-toggle');

// RISKY — may select Elementor's own elements
var toggle = document.querySelector('.toggle');
```

Use unique prefixed IDs: `gl-[section]-[element]`

### Event Listeners

**ALWAYS** add `{ passive: true }` to scroll and touch listeners:
```js
window.addEventListener('scroll', handler, { passive: true });
```

**NEVER** use `document.write()`.
**NEVER** use `jQuery` unless you've confirmed Elementor's jQuery is loaded (it usually is, but don't rely on `$` — use `jQuery` explicitly).

### Timing

**NEVER** rely on DOMContentLoaded inside an Elementor HTML widget — the widget loads after DOM ready. Your code runs on injection. Use direct execution or short `setTimeout` if needed.

---

## Elementor HTML Widget Checklist

Before pasting any section:

- [ ] CSS scoped to section class (`.gl-[section] ...`)
- [ ] Google Fonts link tag added (or already in `<head>`)
- [ ] All IDs prefixed with `gl-`
- [ ] JS wrapped in IIFE
- [ ] No `position: fixed` except nav
- [ ] No `100vw` widths
- [ ] No `:root` variables (or `:root` block included inline)
- [ ] Hover/focus states present on all interactive elements
- [ ] Tested on mobile width (< 480px)
