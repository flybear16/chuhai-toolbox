import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 项目页：https://flybear16.github.io/chuhai-toolbox
export default defineConfig({
  site: 'https://flybear16.github.io',
  base: '/chuhai-toolbox',
  integrations: [sitemap()],
});
