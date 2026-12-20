import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://praktek-bidan-mandiri.vercel.app',
  trailingSlash: 'never',
  integrations: [sitemap({ changefreq: 'weekly', priority: 1.0, lastmod: new Date() })],
});
