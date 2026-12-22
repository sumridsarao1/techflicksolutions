import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_BASE_PATH = '/techflicksolutions/';
const DEFAULT_SITE_URL = 'https://sumridsarao1.github.io/techflicksolutions/';

function normalizeBasePath(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) return DEFAULT_BASE_PATH;
  if (trimmed === '/') return '/';
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`;
}

function normalizeSiteUrl(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
}

function siteFilesPlugin(siteUrl: string): Plugin {
  return {
    name: 'techflick-site-files',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/__SITE_URL__/g, siteUrl);
      },
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n  </url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const base = normalizeBasePath(process.env.VITE_BASE_PATH || env.VITE_BASE_PATH);
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL);

  return {
    plugins: [react(), siteFilesPlugin(siteUrl)],
    base,
    server: {
      host: true,
      port: 3000,
      strictPort: true,
    },
    build: {
      sourcemap: false,
    },
  };
});
