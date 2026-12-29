import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths work both for a project site
  // (username.github.io/repository/) and a user site (username.github.io/).
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
