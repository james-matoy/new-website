#!/usr/bin/env node
/**
 * Apply the WCAG AAA palette to Veyra.
 *
 * Text roles (7:1 target on all real backgrounds):
 *   muted text   #6E667A / #9891A6 / #8A8299 / #3A3545 -> #B0A9C0
 *   accent text  #9B6FCC (color: usages, gradient-text stops) -> #B892FF
 *   CTA gradient #7B4FA6 -> #5E3A82
 *   about card body rgba(245,243,255,0.75) -> rgba(245,243,255,0.85)
 *
 * Non-text UI (borders, SVG strokes, glows) that already meets 3:1 is left
 * untouched. Usage: node scripts/aaa-palette.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGETS = [
  'src/00-tokens.css',
  'scripts/navbar.html',
  'scripts/footer.html',
];

function collect(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(p, out);
    else if (/\.html$/.test(entry.name) && p.includes(path.sep + '02-pages')) out.push(p);
  }
  return out;
}
collect(path.join(ROOT, 'src'), TARGETS);

function rewrite(text) {
  // Muted text tokens -> #B0A9C0
  text = text.replace(/#6E667A/gi, '#B0A9C0');
  text = text.replace(/#9891A6/gi, '#B0A9C0');
  text = text.replace(/#8A8299/gi, '#B0A9C0');
  text = text.replace(/#3A3545/gi, '#B0A9C0');
  // Accent TEXT color (badges, links, labels, step numbers) -> #B892FF
  text = text.replace(/(color\s*:\s*)#9B6FCC/gi, '$1#B892FF');
  // Accent gradient stops used for text (background-clip: text)
  text = text.replace(/(gradient\([^)]*?,\s*)#9B6FCC/gi, '$1#B892FF');
  // CTA / primary button gradient end -> #5E3A82 (keeps #F5F3FF text at 7.97:1)
  text = text.replace(/#7B4FA6/gi, '#5E3A82');
  // About card body text on the purple gradient
  text = text.replace(/rgba\(\s*245\s*,\s*243\s*,\s*255\s*,\s*0\.75\s*\)/gi, 'rgba(245,243,255,0.85)');
  return text;
}

let changed = 0;
for (const file of TARGETS) {
  const before = fs.readFileSync(file, 'utf-8');
  const after = rewrite(before);
  if (before !== after) {
    fs.writeFileSync(file, after, 'utf-8');
    changed++;
    console.log(`Updated ${path.relative(ROOT, file)}`);
  }
}
console.log(`Done — updated ${changed} file(s).`);