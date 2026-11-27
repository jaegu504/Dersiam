import { defineConfig } from 'vite';

export default defineConfig({
  // Netlify serves from '/', GitHub Pages from '/Dersiam/' (set by the Pages workflow)
  base: process.env.BASE_PATH || '/',
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./tests/loadBooks.setup.js'],
  },
});
