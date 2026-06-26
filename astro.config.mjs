// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://csshardwood.dk',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      // Tell crawlers the pages are fresh and roughly how often they change.
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
});
