// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://covenantofsnowcreek.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      // Size-matched fallback so text doesn't jump when Poppins finishes loading.
      weights: [400, 600],
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/poppins-latin-400-normal.woff2'],
            weight: 400,
            style: 'normal',
          },
          {
            src: ['./src/assets/fonts/poppins-latin-600-normal.woff2'],
            weight: 600,
            style: 'normal',
          },
        ],
      },
    },
  ],
  build: {
    // The CSS is small, so inline it and skip a render-blocking request.
    inlineStylesheets: 'always',
  },
});
