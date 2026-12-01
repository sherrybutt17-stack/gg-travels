// Post-build: write a strict Content-Security-Policy <meta> into every exported HTML page.
//
// GitHub Pages can't send custom response headers, so the policy goes in a <meta> tag.
// Inline scripts are allowed only by their exact SHA-256 hash (computed per page), so no
// 'unsafe-inline' and no 'unsafe-eval' for scripts. Run automatically by `npm run build`.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith(".html") ? [p] : [];
  });

// Script types the browser never executes (data blocks such as JSON-LD) need no hash.
const DATA_TYPES = /type\s*=\s*["']?(application\/(ld\+)?json)["']?/i;

function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(" ")}`.trim(),
    // React/Motion write inline style attributes for animation; styles can't run code.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    // The contact form posts to Web3Forms; nothing else is fetched from other sites.
    "connect-src 'self' https://api.web3forms.com",
    "form-action 'self' https://api.web3forms.com",
    "frame-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "manifest-src 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

let pages = 0;
for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;

  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/.test(attrs) || DATA_TYPES.test(attrs) || body.length === 0) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }

  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}"/>`;
  // Must come before any script, so put it straight after <meta charSet>.
  const anchor = html.match(/<meta charSet="utf-8"\/>/i);
  if (!anchor) throw new Error(`add-csp: no <meta charSet> in ${file}`);
  html = html.replace(anchor[0], anchor[0] + meta);
  writeFileSync(file, html);
  pages++;
}
console.log(`add-csp: wrote Content-Security-Policy into ${pages} pages`);
