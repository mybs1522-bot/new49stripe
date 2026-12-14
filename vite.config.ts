import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 4000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      build: {
        target: 'es2020',
        rollupOptions: {
          output: {
            // stable vendor chunks: cached across deploys, downloaded in parallel
            manualChunks(id: string) {
              const m = id.replace(/\\/g, '/');
              if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(m)) return 'react';
              if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(m)) return 'motion';
            },
          },
        },
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
