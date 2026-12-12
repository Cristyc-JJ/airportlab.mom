import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://airportlab.mom',
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html|\/)$/.test(page),
    }),
  ],
  output: 'static',
  trailingSlash: 'always',
});
