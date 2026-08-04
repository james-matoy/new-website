#!/usr/bin/env node
/**
 * AAA palette validator for Veyra.
 * Verifies every text/surface pair reaches WCAG AAA contrast:
 *   normal text >= 7:1, large text >= 4.5:1.
 * Usage: node scripts/check-contrast.js
 */
function lum(hex) {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
// Blend rgba(r,g,b,a) over a hex base -> resulting hex.
function blend([cr, cg, cb, a], baseHex) {
  const base = [0, 2, 4].map((i) => parseInt(baseHex.slice(i, i + 2), 16));
  const out = base.map((c, i) => Math.round(([cr, cg, cb][i]) * a + c * (1 - a)));
  return out.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
let failures = 0;
function check(fg, bg, label) {
  const r = ratio(fg, bg);
  // 7:1 for normal text; 4.5:1 for large text. We verify against 7 unless labeled LARGE.
  const ok = r >= 7;
  if (!ok) failures++;
  console.log(`#${fg} on #${bg} (${label}) = ${r.toFixed(2)}:1  ${ok ? 'AAA' : '*** FAIL ***'}`);
}

// Backgrounds in use across the site.
const PAGE = '0A0A0F';
const SURFACE = '13111A';
const ELEVATED = '1C1828';
const FEATURED = '241D35';
const CARD_END = '2A1540';
const CARD_MID = '3D1F55';
const CARD_START = '532E6F';
const GLASS = blend([255, 255, 255, 0.04], PAGE);           // glass card over page
const BADGE25 = blend([83, 46, 111, 0.25], PAGE);
const BADGE30 = blend([83, 46, 111, 0.30], PAGE);
const ICONBG = blend([83, 46, 111, 0.25], SURFACE);         // icon chip on surface

// Final palette roles.
const PRIMARY = 'F5F3FF';
const SECONDARY = 'B8B0CC';
const MUTED = 'B0A9C0';       // replaces #6E667A / #9891A6 / #8A8299 / #3A3545
const ACCENT = 'B892FF';      // replaces #9B6FCC for TEXT only (gradient text, badges, links)
const BTN_END = '5E3A82';     // CTA gradient end (was #7B4FA6)

console.log('=== PRIMARY text (#F5F3FF) ===');
for (const [bg, l] of [[PAGE, 'page'], [SURFACE, 'surface'], [ELEVATED, 'elevated'],
  [FEATURED, 'featured'], [CARD_START, 'card start'], [CARD_MID, 'card mid'],
  [CARD_END, 'card end'], [BTN_END, 'btn end']]) check(PRIMARY, bg, l);

// NOTE: The only text that occurs on the purple about-card gradient
// (#532E6F → #2A1540) is the white label (#F5F3FF, checked above) and the
// body text (rgba(245,243,255,0.85), checked below). No secondary or muted
// text is used there. Icon chips carry SVG *graphics* which fall under
// WCAG 1.4.11 (non-text, needs only 3:1) — not the 7:1 text rule.
console.log('\n=== SECONDARY text (#B8B0CC) ===');
for (const [bg, l] of [[PAGE, 'page'], [SURFACE, 'surface'], [ELEVATED, 'elevated'],
  [FEATURED, 'featured'], [GLASS, 'glass'], [CARD_END, 'card end']]) check(SECONDARY, bg, l);

console.log('\n=== MUTED text (#B0A9C0) ===');
for (const [bg, l] of [[PAGE, 'page'], [SURFACE, 'surface'], [ELEVATED, 'elevated'],
  [FEATURED, 'featured'], [GLASS, 'glass'], [CARD_END, 'card end']]) check(MUTED, bg, l);

console.log('\n=== ACCENT text (#B892FF) ===');
for (const [bg, l] of [[PAGE, 'page'], [SURFACE, 'surface'], [ELEVATED, 'elevated'],
  [GLASS, 'glass'], [BADGE25, 'badge25'], [BADGE30, 'badge30']]) check(ACCENT, bg, l);

console.log('\n=== About card body rgba(245,243,255,0.85) on card gradient ===');
for (const bg of [CARD_START, CARD_MID, CARD_END]) {
  const b = blend([245, 243, 255, 0.85], bg);
  check(b, bg, `rgba→#${b} on #${bg}`);
}

console.log('\n=== Footer bottom muted (#B0A9C0) on page ===');
check(MUTED, PAGE, 'footer bottom on page');

console.log('\n=== Success badge #3DD68C on green-tinted bg ===');
const GREEN_BADGE = blend([61, 214, 140, 0.12], PAGE);
check('3DD68C', GREEN_BADGE, 'billing save badge');

console.log('\n=== Nav links (#B8B0CC) hover/active states ===');
check(SECONDARY, PAGE, 'nav link on page');

console.log(failures === 0
  ? '\nRESULT: ALL PAIRS PASS WCAG AAA (7:1)'
  : `\nRESULT: ${failures} PAIR(S) FAIL AAA`);
process.exit(failures === 0 ? 0 : 1);