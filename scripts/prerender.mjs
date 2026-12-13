/*
 * Runs after `vite build`. Renders the top of the hero to static HTML and puts it inside #root in
 * dist/index.html, so the headline, pills and video poster paint before any JavaScript has loaded.
 * React then replaces it with the live page (see index.tsx and components/HeroIntro.tsx).
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist', 'index.html');

const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { HeroPrerenderShell } = await vite.ssrLoadModule('/components/HeroIntro.tsx');
  const markup = renderToStaticMarkup((React.default ?? React).createElement(HeroPrerenderShell));

  // Only the landing page should show it; other routes drop it before first paint.
  const shell =
    `<div data-prerender>${markup}</div>` +
    `<script>if(location.pathname!=='/'&&location.pathname!=='/landing'){var p=document.querySelector('[data-prerender]');p&&p.remove()}else{window.__PRERENDERED__=true}</script>`;

  const html = await readFile(htmlPath, 'utf8');
  if (!html.includes('<div id="root"></div>')) throw new Error('empty #root not found in dist/index.html');
  await writeFile(htmlPath, html.replace('<div id="root"></div>', `<div id="root">${shell}</div>`));
  console.log(`prerender: hero injected (${(markup.length / 1024).toFixed(1)} KB)`);
} finally {
  await vite.close();
}
