import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://promapconsultancy.github.io',
  base: '/website',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
