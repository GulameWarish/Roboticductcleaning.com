import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

if (typeof globalThis.localStorage === 'undefined') {
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  };
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '..');
const distDir = path.join(clientDir, 'dist');
const ssrDir = path.join(clientDir, 'dist-ssr');
const sitemapPath = path.join(clientDir, 'public', 'sitemap.xml');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const replaceTag = (html, regex, replacement) =>
  regex.test(html) ? html.replace(regex, replacement) : html;

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  let template = fs.readFileSync(templatePath, 'utf-8');

  // Inline built CSS into <style> to eliminate render-blocking stylesheet request
  const cssLinkMatch = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssLinkMatch) {
    const cssPath = path.join(distDir, cssLinkMatch[1].replace(/^\/+/, ''));
    if (fs.existsSync(cssPath)) {
      const cssContent = fs.readFileSync(cssPath, 'utf-8');
      template = template.replace(cssLinkMatch[0], `<style>${cssContent}</style>`);
    }
  }

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');

  const routeMatches = [...sitemapXml.matchAll(/<loc>https:\/\/www\.roboticductcleaning\.com(\/[^<]*)<\/loc>/g)];
  const routes = [...new Set(routeMatches.map((m) => m[1] || '/'))];

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  let successCount = 0;
  for (const route of routes) {
    try {
      const { html, seo } = render(route);
      const canonicalUrl = seo.canonical || `https://www.roboticductcleaning.com${route}`;
      const pageTitle = seo.title || 'Robotic & HVAC Duct Cleaning Services in India | RDC Pvt Ltd';
      const pageDesc =
        seo.description ||
        'Robotic, HVAC and kitchen exhaust duct cleaning for offices, hospitals and factories across India.';

      let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
      pageHtml = replaceTag(pageHtml, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>`);
      pageHtml = replaceTag(
        pageHtml,
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapeHtml(pageDesc)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<link rel="canonical" href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<meta property="og:url" content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<meta property="og:title" content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapeHtml(pageDesc)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`
      );
      pageHtml = replaceTag(
        pageHtml,
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapeHtml(pageDesc)}" />`
      );

      if (seo.schema) {
        const schemaTag = `    <script id="page-schema-jsonld" type="application/ld+json">${JSON.stringify(seo.schema)}</script>\n  </head>`;
        pageHtml = pageHtml.replace('  </head>', schemaTag);
      }

      const cleanRoute = route.replace(/^\/+|\/+$/g, '');
      const outPath = cleanRoute
        ? path.join(distDir, cleanRoute, 'index.html')
        : path.join(distDir, 'index.html');

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, pageHtml, 'utf-8');
      successCount++;
    } catch (err) {
      console.error(`Failed to prerender ${route}:`, err);
      throw err;
    }
  }

  // Also generate 404.html with noindex for Apache ErrorDocument 404
  const { html: notFoundHtml } = render('/404-not-found');
  let page404 = template.replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`);
  page404 = replaceTag(page404, /<title>[\s\S]*?<\/title>/, '<title>404 - Page Not Found | RDC Pvt Ltd</title>');
  page404 = replaceTag(
    page404,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  fs.writeFileSync(path.join(distDir, '404.html'), page404, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`PRERENDER_OK: ${successCount}/${routes.length} routes prerendered + 404.html.`);
}

prerender();
