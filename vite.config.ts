/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_CUSTOM_DOMAIN = 'simulador2027.site';
const DEFAULT_ADSENSE_CLIENT_ID = 'ca-pub-6767781253209666';
const rawCustomDomain = (process.env.VITE_CUSTOM_DOMAIN ?? DEFAULT_CUSTOM_DOMAIN).trim();
const cleanCustomDomain = rawCustomDomain
  .replace(/^https?:\/\//i, '')
  .replace(/\/+$/, '');
const adsenseClientId = (process.env.VITE_ADSENSE_CLIENT_ID ?? DEFAULT_ADSENSE_CLIENT_ID).trim();
const basePath = cleanCustomDomain
  ? '/'
  : (process.env.VITE_BASE_PATH ?? (process.env.GITHUB_ACTIONS ? '/simulator/' : '/'));

const siteUrl = cleanCustomDomain
  ? `https://${cleanCustomDomain}/`
  : 'https://rickeletro.github.io/simulator/';

function adsenseAndPagesPlugin(): Plugin {
  return {
    name: 'adsense-and-pages-plugin',
    apply: 'build',
    transformIndexHtml(html) {
      if (!adsenseClientId) {
        return html;
      }
      const tags = [
        {
          tag: 'meta',
          attrs: {
            name: 'google-adsense-account',
            content: adsenseClientId,
          },
          injectTo: 'head' as const,
        },
        {
          tag: 'script',
          attrs: {
            async: true,
            src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClientId)}`,
            crossorigin: 'anonymous',
          },
          injectTo: 'head' as const,
        },
      ];
      return { html, tags };
    },
    generateBundle() {
      const sitemapUrl = `${siteUrl}sitemap.xml`;
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n    <lastmod>2026-12-22</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      });

      if (cleanCustomDomain) {
        this.emitFile({
          type: 'asset',
          fileName: 'CNAME',
          source: `${cleanCustomDomain}\n`,
        });
      }

      if (adsenseClientId) {
        const publisherId = adsenseClientId.replace(/^ca-/, '');
        this.emitFile({
          type: 'asset',
          fileName: 'ads.txt',
          source: `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`,
        });
      }
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [react(), adsenseAndPagesPlugin()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: ['src/test/**', 'src/main.tsx', '**/*.d.ts'],
    },
  },
});
