import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://consulticsa.rk8.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
