import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function indexing(siteOrigin?: string): Plugin {
  const url = siteOrigin ? new URL(siteOrigin) : undefined;
  if (url && (url.protocol !== 'https:' || url.href !== url.origin + '/')) {
    throw new Error('PUBLIC_SITE_ORIGIN must be an HTTPS origin without a path, query or credentials.');
  }
  return {
    name: 'portfolio-indexing',
    apply: 'build',
    transformIndexHtml(html) {
      if (!url) return html;
      return {
        html: html.replace('content="/portfolio-share.jpg"', 'content="' + url.origin + '/portfolio-share.jpg"'),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: url.href } },
        ],
      };
    },
    generateBundle() {
      const sitemap = url ? 'Sitemap: ' + url.origin + '/sitemap.xml\n' : '';
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' + sitemap });
      if (url) this.emitFile({
        type: 'asset', fileName: 'sitemap.xml',
        source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + url.href + '</loc></url></urlset>\n',
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), indexing(loadEnv(mode, '.', 'PUBLIC_SITE_ORIGIN').PUBLIC_SITE_ORIGIN)],
  optimizeDeps: { exclude: ['lucide-react'] },
}));
