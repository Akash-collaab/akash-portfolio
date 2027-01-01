import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Subpath for github.com/Akash-collaab/akash-portfolio (use '/' for Akash-collaab.github.io or custom domain)
  base: '/akash-portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
