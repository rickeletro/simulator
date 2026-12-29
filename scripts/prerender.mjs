import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const templatePath = path.join(distDir, 'index.html');

const rawDomain = (process.env.VITE_CUSTOM_DOMAIN ?? 'simulador2027.site').trim();
const cleanDomain = rawDomain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
const siteUrl = cleanDomain
  ? `https://${cleanDomain}/`
  : 'https://rickeletro.github.io/simulator/';
const lastMod = '2026-12-28';

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaContent(html, selectorAttr, selectorValue, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${selectorAttr}="${selectorValue}"[^>]*content=")[^"]*("[^>]*>)`,
    'i',
  );
  return html.replace(regex, `$1${escaped}$2`);
}

function replaceLinkHref(html, rel, href) {
  const escaped = escapeHtmlAttr(href);
  const regex = new RegExp(
    `(<link\\s+[^>]*rel="${rel}"[^>]*href=")[^"]*("[^>]*>)`,
    'i',
  );
  return html.replace(regex, `$1${escaped}$2`);
}

async function run() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { ALL_ROUTES, renderRoute } = await import(ssrEntryUrl);

  const sitemapEntries = [];
  let homeHtml = template;

  for (const route of ALL_ROUTES) {
    const rendered = renderRoute(route);
    const relativePath = rendered.path.replace(/^\/+/, '');
    const canonicalUrl = new URL(relativePath, siteUrl).toString();

    let pageHtml = template.replace(
      '<div id="root"></div>',
      `<div id="root">${rendered.html}</div>`,
    );
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlAttr(rendered.title)}</title>`,
    );
    pageHtml = replaceMetaContent(pageHtml, 'name', 'description', rendered.description);
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:title', rendered.title);
    pageHtml = replaceMetaContent(
      pageHtml,
      'property',
      'og:description',
      rendered.description,
    );
    pageHtml = replaceMetaContent(pageHtml, 'property', 'og:url', canonicalUrl);
    pageHtml = replaceLinkHref(pageHtml, 'canonical', canonicalUrl);

    if (route === 'home') {
      homeHtml = pageHtml;
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const targetDir = path.join(distDir, relativePath);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
    }

    sitemapEntries.push(
      [
        '  <url>',
        `    <loc>${canonicalUrl}</loc>`,
        `    <lastmod>${lastMod}</lastmod>`,
        `    <changefreq>${rendered.changefreq}</changefreq>`,
        `    <priority>${rendered.priority}</priority>`,
        '  </url>',
      ].join('\n'),
    );
  }

  // Fallback 404.html para rotas não encontradas no GitHub Pages
  fs.writeFileSync(path.join(distDir, '404.html'), homeHtml, 'utf-8');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Remove artefato temporário do build SSR
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Geradas ${ALL_ROUTES.length} páginas estáticas + 404.html + sitemap.xml em dist/`,
  );
}

run().catch((err) => {
  console.error('[prerender] Falhou:', err);
  process.exit(1);
});
