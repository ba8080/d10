import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

// GitHub Pages serves static files. Only directives supported in a meta CSP
// belong here. Anti-framing and MIME controls require HTTP response headers.
export function applyPagePolicies(dist) {
  for (const file of readdirSync(dist, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const target = path.join(dist, file);
    const html = readFileSync(target, 'utf8');
    if (!/<head>/i.test(html)) continue; // Keep Search Console's plain verification token intact.

    const checkoutReturn = file === path.join('thanks', 'index.html');
    const hasPixels = file === 'index.html' || checkoutReturn;
    const scripts = ["'self'"];
    if (hasPixels) {
      // These two SDKs are loaded by the existing consent handlers.
      scripts.push('https://connect.facebook.net', 'https://analytics.tiktok.com', 'https://*.tiktokcdn.com');
    }
    if (checkoutReturn) {
      // Hash the exact inline checkout bootstrap, accounting for HTML newline normalization.
      const source = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];
      if (!source) throw new Error('Checkout return script missing from ' + file);
      const hash = createHash('sha256').update(source.replace(/\r\n?/g, '\n')).digest('base64');
      scripts.push(`'sha256-${hash}'`);
    }
    const policy = [
      "default-src 'self'",
      "base-uri 'none'",
      "object-src 'none'",
      "form-action 'self' https://wa.me https://*.hyp.co.il",
      "style-src 'self' 'unsafe-inline'", // React animation styles and standalone pages.
      `script-src ${scripts.join(' ')}`,
      // Consent-gated SDKs use region-specific HTTPS image and beacon endpoints.
      hasPixels ? "connect-src 'self' https:" : "connect-src 'self'",
      hasPixels ? "img-src 'self' data: blob: https:" : "img-src 'self' data:",
      hasPixels ? 'frame-src https://*.facebook.com https://*.tiktok.com' : "frame-src 'none'",
    ].join('; ');

    // Insert before any resource loads, keeping the document encoding first.
    const head = /<head>\s*<meta charset="UTF-8"\s*\/?>/i;
    if (!head.test(html)) throw new Error('Expected UTF-8 declaration at the start of ' + file);
    const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}" />`;
    const referrer = checkoutReturn ? '\n  <meta name="referrer" content="no-referrer" />' : '';
    writeFileSync(target, html.replace(head, `$&\n  ${meta}${referrer}`));
  }
}
