import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Link previews need full addresses. Vercel and Netlify provide the domain at build time.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : (process.env.URL ?? 'http://localhost:4173'));

export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) }],
  test: { include: ['src/**/*.test.ts'] },
});
