// client/vite.ssr.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    ssr: true, // 明确启用 SSR 模式
    rollupOptions: {
      input: {
        'entry-server': resolve(__dirname, '../server/entry-server.jsx')
      },
      output: {
        // 直接输出到根目录，无 assets/，无 hash
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    },
    outDir: '../dist/server', // 输出到 dist/server
    emptyOutDir: true,
    minify: false, // 可选：方便调试
  }
});