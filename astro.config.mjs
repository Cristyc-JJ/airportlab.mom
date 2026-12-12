import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://airportlab.mom',
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html|\/)$/.test(page),
      xslURL: '/sitemap.xsl',
    }),
    {
      name: 'copy-sitemap-xml',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const outDir = fileURLToPath(dir);
          const src = path.join(outDir, 'sitemap-0.xml');
          const dest = path.join(outDir, 'sitemap.xml');
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, dest);
          }
        },
      },
    },
  ],
  output: 'static',
  trailingSlash: 'always',
});
