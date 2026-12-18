import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const ollamaProxy = {
  target: 'http://127.0.0.1:11434',
  changeOrigin: true,
  rewrite: (path: string) => path.replace(/^\/ollama/, ''),
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/ollama': ollamaProxy,
    },
  },
  preview: {
    proxy: {
      '/ollama': ollamaProxy,
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
