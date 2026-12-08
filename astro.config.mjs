// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://thatmusictherapylot.uk',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Old Squarespace paths and retired routes. With trailingSlash: 'always',
  // Astro treats /path and /path/ as one route, so only the slash form is declared here.
  // public/_redirects lists both forms for Cloudflare HTTP 301s.
  redirects: {
    '/home/': '/',
    '/therapyforyou/': '/therapy/',
    '/professionalsandinstitutions/': '/consulting/',
    '/contact/': '/',
    '/appointments/': '/therapy/',
    '/packages/': '/therapy/',
    '/online/': '/online-work/',
    '/measurement/': '/consulting/',
    '/futurefocussed/': '/',
    '/simt/': '/',
    '/new-page-3/': '/',
    '/process-based-music-therapy/': '/theoretical-stance/',
    '/online-work/ebsa-music-therapy/': '/therapy/for-ebsa/',
    '/online-work/carer-support/': '/therapy/for-parents-carers/',
  },
});
