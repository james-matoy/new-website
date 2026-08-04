#!/usr/bin/env node
/**
 * Veyra static preview server (zero-dependency).
 * Serves the built `site/` directory with SPA-style fallback to 404.html.
 *
 * Usage:
 *   node scripts/serve.js            # http://localhost:4173
 *   node scripts/serve.js --port 8080
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'site');
const PORT = Number(process.argv[process.argv.indexOf('--port') + 1]) || 4173;
const MAX_PORT_ATTEMPTS = 20;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.map': 'application/json; charset=utf-8',
};

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type || 'text/plain; charset=utf-8' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.normalize(path.join(OUT, urlPath));

  // Prevent path traversal outside the output dir.
  if (!filePath.startsWith(OUT)) {
    return send(res, 403, 'Forbidden');
  }

  // Directory request -> index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Missing file -> 404.html (keeps status 404 so clients know it's a miss)
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    const notFound = path.join(OUT, '404.html');
    if (fs.existsSync(notFound)) {
      return send(res, 404, fs.readFileSync(notFound), 'text/html; charset=utf-8');
    }
    return send(res, 404, 'Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  send(res, 200, fs.readFileSync(filePath), MIME[ext] || 'application/octet-stream');
});

function listen(port, attemptsLeft) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.log(`Port ${port} is in use — trying ${port + 1}…`);
      listen(port + 1, attemptsLeft - 1);
    } else {
      console.error(`Failed to start preview server: ${err.message}`);
      process.exit(1);
    }
  });
  server.listen(port, () => {
    console.log(`Veyra preview → http://localhost:${port}`);
    console.log(`Serving: ${OUT}`);
  });
}

listen(PORT, MAX_PORT_ATTEMPTS);