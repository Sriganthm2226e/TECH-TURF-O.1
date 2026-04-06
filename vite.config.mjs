import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        quinta: resolve(__dirname, 'pages/quinta.html'),
        trend_hive: resolve(__dirname, 'pages/trend_hive.html'),
        click_sphere: resolve(__dirname, 'pages/click_sphere.html'),
        shopping: resolve(__dirname, 'pages/shopping.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        estimator: resolve(__dirname, 'pages/estimator.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
      external: ['THREE', 'lucide'],
      output: {
        globals: {
          THREE: 'THREE',
          lucide: 'lucide',
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
