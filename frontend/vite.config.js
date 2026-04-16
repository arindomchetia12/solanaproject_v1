import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/loan': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/agent': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
});
