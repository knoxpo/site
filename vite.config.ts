import { fileURLToPath } from 'node:url';
import { joinbud } from '@joinbud/vite';
import tailwind from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.SITE_BASE ?? '/',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [joinbud({ routes: false, transforms: false }), react(), tailwind()],
  // The static build and the client both need absolute URLs for llms.txt links.
  define: { __SITE_ORIGIN__: JSON.stringify(new URL(process.env.SITE_ORIGIN ?? 'https://knoxpo.github.io').origin) },
  build: { target: 'es2023' },
});
