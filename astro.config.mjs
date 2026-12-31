import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://velopercat.github.io',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
