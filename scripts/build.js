#!/usr/bin/env node
/**
 * Veyra static site builder (Node.js version)
 * Usage:
 *   node scripts/build.js            # build to site/
 *   node scripts/build.js --check    # verify pages and check for brand residue
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const TOKENS = path.join(SRC, '00-tokens.css');
const SCRIPTS = path.join(ROOT, 'scripts');
const SECTIONS = path.join(SCRIPTS, 'sections');
const ASSETS_SRC = path.join(ROOT, 'assets');
const OUT = path.join(ROOT, 'site');

const HOME_SECTIONS = [
  '02-pages/01-home/01-hero.html',
  '02-pages/01-home/02-about.html',
  '02-pages/01-home/03-practical-ai.html',
  '02-pages/01-home/04-platforms.html',
  '02-pages/01-home/05-why-adopt.html',
  '02-pages/06-services/03-faq.html',
  '02-pages/01-home/06-cta-bring-ai.html',
];
const ABOUT_SECTIONS = [
  '02-pages/02-about/01-who-we-are.html',
  '02-pages/02-about/02-company-background.html',
];
const SERVICES_SECTIONS = [
  '02-pages/06-services/01-features.html',
  '02-pages/06-services/02-pricing.html',
  '02-pages/06-services/03-faq.html',
];
const CASE_STUDIES_SECTIONS = ['02-pages/07-case-studies/01-case-studies.html'];
const CONTACT_SECTIONS = ['02-pages/05-contact/01-contact.html'];
const LEGAL_SECTIONS = {
  'privacy-policy.html':  ['Privacy Policy',  '02-pages/04-legal/01-privacy-policy.html'],
  'terms-of-service.html': ['Terms of Service', '02-pages/04-legal/02-terms-of-service.html'],
  'cookie-policy.html':   ['Cookie Policy',   '02-pages/04-legal/03-cookie-policy.html'],
  'security.html':        ['Security',        '02-pages/04-legal/04-security.html'],
};

const PAGES = [
  ['index.html', 'Veyra — AI Automation for Financial & Healthcare Operations',
   'Veyra builds AI automation for patient intake, claims tracking, invoice reconciliation, and compliance reporting — with human-in-the-loop review and audit logging built in.', HOME_SECTIONS],
  ['services.html', 'Services — Veyra AI Automation',
   'Veyra service tiers and capabilities for financial services and healthcare operations automation.', SERVICES_SECTIONS],
  ['about.html', 'About — Veyra',
   'Veyra is a Davao City-based AI automation studio for financial services and healthcare operations.', ABOUT_SECTIONS],
  ['contact.html', 'Contact — Veyra',
   'Get in touch with the Veyra team about AI automation for your operations.', CONTACT_SECTIONS],
  ['case-studies.html', 'Case Studies — Veyra',
   'Workflow breakdowns: patient intake automation and invoice reconciliation pipelines.', CASE_STUDIES_SECTIONS],
  ['404.html', 'Page Not Found — Veyra',
   'The page you are looking for does not exist.', ['02-pages/08-misc/01-404.html']],
];

function read(p) { return fs.readFileSync(p, 'utf-8'); }

function stripLinks(html) {
  return html.replace(/\s*<link\b[^>]*>/gi, '');
}

function stripStyles(html) {
  const blocks = [];
  const cleaned = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, c) => { blocks.push(c); return ''; });
  return [cleaned, blocks.join('\n')];
}

function renderFragment(rel, homeHref = 'index.html', assetsPrefix = '') {
  let html = read(path.join(SRC, rel));
  html = stripLinks(html);
  html = html.replace(/\s*<title>[\s\S]*?<\/title>/gi, '');
  html = html.replace(/\s*<meta\b[^>]*>/gi, '');
  html = html.replace(/\s*<body[^>]*>/gi, '');
  html = html.replace(/\s*<\/body>/gi, '');
  html = html.replace(/\s*<\/html>/gi, '');
  html = html.replace(/\s*<!DOCTYPE\b[^>]*>/gi, '');
  html = html.replace(/src="assets\//g, `src="${assetsPrefix}assets/`);
  html = html.replace(/href="assets\//g, `href="${assetsPrefix}assets/`);
  // page links: href="something.html" (non-asset)
  html = html.replace(/href="(?!assets\/|https?:\/\/)([^"]+\.html)"/g, (m, file) => {
    if (file === 'index.html') return `href="${homeHref}"`;
    return m;
  });
  const [cleaned, css] = stripStyles(html);
  return [cleaned.trim(), css.trim()];
}

function renderPartial(file, homeHref, assetsPrefix) {
  // file should always be relative to scripts/; resolve it
  const p = path.join(SCRIPTS, file);
  let html = read(p);
  html = html.replace(/__HOME__/g, homeHref);
  html = html.replace(/__ASSETS__/g, assetsPrefix);
  const [cleaned, css] = stripStyles(html);
  return [cleaned.trim(), css.trim()];
}

function assemble(navbar, footer, cssBlocks, bodyHtml, title, description) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="title" content="${title}">
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="assets/img/veyra-logo.svg">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <!-- Non-blocking font load: fonts don't delay first paint on mobile -->
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap"></noscript>
  <style>
${cssBlocks}
  </style>
</head>
<body style="margin:0;background:#0A0A0F;">
${navbar}
<main id="main">
${bodyHtml}
</main>
${footer}
</body>
</html>`;
}

function buildPage(filename, title, description, fragments, homeHref, assetsPrefix) {
  const [navbar, navCss] = renderPartial('navbar.html', homeHref, assetsPrefix);
  const [footer, footCss] = renderPartial('footer.html', homeHref, assetsPrefix);

  const bodyParts = [];
  const cssParts = [];
  for (const rel of fragments) {
    const candidate = path.join(SRC, rel);
    if (fs.existsSync(candidate)) {
      const [html, css] = renderFragment(rel, homeHref, assetsPrefix);
      bodyParts.push(html);
      if (css) cssParts.push(css);
    } else {
      // manual sections live in scripts/sections/<basename>
      const manualRel = 'sections/' + path.basename(rel);
      const [html, css] = renderPartial(manualRel, homeHref, assetsPrefix);
      bodyParts.push(html);
      if (css) cssParts.push(css);
    }
  }

  const tokensCss = fs.existsSync(TOKENS) ? read(TOKENS) : '';
  const css = [tokensCss, navCss, ...cssParts, footCss].filter(Boolean).join('\n');
  const doc = assemble(navbar, footer, css, bodyParts.join('\n\n'), title, description);
  const outPath = path.join(OUT, filename);
  fs.writeFileSync(outPath, doc, 'utf-8');
  return outPath;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  fs.mkdirSync(OUT, { recursive: true });
  fs.cpSync(ASSETS_SRC, path.join(OUT, 'assets'), { recursive: true });
  // Cloudflare Pages config (_headers, _redirects) — copied into the output root.
  const PUBLIC_SRC = path.join(ROOT, 'public');
  if (fs.existsSync(PUBLIC_SRC)) {
    fs.cpSync(PUBLIC_SRC, OUT, { recursive: true });
  }

  const built = [];
  for (const [filename, title, desc, frags] of PAGES) {
    const homeHref = 'index.html';
    built.push(buildPage(filename, title, desc, frags, homeHref, ''));
  }

  for (const [filename, [title, frag]] of Object.entries(LEGAL_SECTIONS)) {
    built.push(buildPage(filename, `${title} — Veyra`, `Veyra ${title.toLowerCase()} — read our ${title.toLowerCase()}.`, [frag], 'index.html', ''));
  }

  console.log(`Built ${built.length} pages into ${OUT}`);

  if (checkOnly) {
    const bad = [];
    for (const page of built) {
      const text = fs.readFileSync(page, 'utf-8');
      if (text.includes('__HOME__') || text.includes('__ASSETS__') || text.includes('__TITLE__') || text.includes('__DESCRIPTION__')) {
        bad.push(path.basename(page));
      }
      const brand = text.match(/geniuslabsai\.io|Genius Labs|AgentGenius|Cortexa/i);
      if (brand) bad.push(`${path.basename(page)} (brand residue: ${brand[0]})`);
    }
    if (bad.length) {
      console.log('CHECK FAILED:', [...new Set(bad)].sort().join(', '));
      process.exit(1);
    }
    console.log('CHECK OK: no template tokens or brand residue found.');
  }
}

main();