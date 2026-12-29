import { fileURLToPath } from 'node:url';
import { joinbud } from '@joinbud/vite';
import tailwind from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.SITE_BASE ?? '/',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [joinbud({ routes: false, transforms: false }), react(), tailwind()],
  build: { target: 'es2023' },
});
