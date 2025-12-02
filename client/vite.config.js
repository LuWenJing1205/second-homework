// client/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../dist/client',
    // 不要手动设置 input！让 Vite 自动从 index.html 解析
  }
});
