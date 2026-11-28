import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Single constants for site URL & base path — set BASE_PATH = '' for root or custom domain
export const SITE_URL = 'https://parsa84-pb.github.io';
export const BASE_PATH = '/Parsa-Bishe.github.io';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          fa: 'fa',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
