// Injects the server-rendered home page into dist/index.html after `vite build`.
// The browser still mounts the app with createRoot, which replaces this markup,
// so visitors get the same interactive site and crawlers get readable HTML.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const indexPath = path.join(root, 'dist', 'index.html');

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
if (!appHtml || appHtml.length < 2000) throw new Error(`Prerender produced too little HTML (${appHtml?.length ?? 0} chars)`);

const template = readFileSync(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('Could not find the root element in dist/index.html');
writeFileSync(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`));
rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered home page: ${appHtml.length} characters of HTML`);
