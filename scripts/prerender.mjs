// Generate initial markup for hydration, and separate static pages for policy links.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { renderPolicies } from './policies.mjs';
import { applyPagePolicies } from './security.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const indexPath = path.join(root, 'dist', 'index.html');

const { render, policyPages } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
if (!appHtml || appHtml.length < 2000) throw new Error(`Prerender produced too little HTML (${appHtml?.length ?? 0} chars)`);

const template = readFileSync(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('Could not find the root element in dist/index.html');
writeFileSync(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`));
renderPolicies(path.dirname(indexPath), template, policyPages);
applyPagePolicies(path.dirname(indexPath));
rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered home page: ${appHtml.length} characters of HTML`);
