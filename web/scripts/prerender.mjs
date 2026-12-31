import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, '..');
const distDir = path.join(webRoot, 'dist');
const ssrOutDir = path.join(webRoot, '.ssr-tmp');

try {
  await build({
    root: webRoot,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const serverEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);
  const appHtml = render('/');

  const htmlPath = path.join(distDir, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/i, '');

  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`Pre-rendered ${htmlPath} (${appHtml.length} chars)`);
} finally {
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}
