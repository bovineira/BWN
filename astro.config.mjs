import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Páginas de anúncio, obrigado e bio ficam fora da busca.
const foraDaBusca = ['/obrigado', '/links', '/de-novo', '/apresentacao-comercial'];

export default defineConfig({
  site: 'https://www.bwnmidia.com',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (u) => !foraDaBusca.some((p) => u.replace(/\/$/, '').endsWith(p)) })],
  devToolbar: { enabled: false },
  server: { port: 3004 },
});
