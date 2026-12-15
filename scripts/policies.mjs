// Publish the same policies for direct links, search engines and visitors without JS.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export function renderPolicies(dist, template, pages) {
  const styles = template.match(/<link [^>]*rel="stylesheet"[^>]*>/g)?.join('\n    ');
  if (!styles) throw new Error('Missing storefront CSS for policy pages');
  for (const { slug, title, description, html } of pages) {
    const dir = path.join(dist, slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'index.html'), `<!doctype html>
<html lang="he" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} | D10 AI</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="https://www.d10.store/${slug}/" />
    <link rel="icon" href="/favicon.svg" />
    ${styles}
  </head>
  <body><main>${html}</main></body>
</html>\n`);
  }
}
