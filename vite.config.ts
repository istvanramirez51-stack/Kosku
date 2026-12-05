import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'deftly-unviable-saturday.ngrok-free.dev',
    ],
    hmr: {
      protocol: 'wss',
      host: 'deftly-unviable-saturday.ngrok-free.dev',
      clientPort: 433,
    },
  },

  plugins: [react()],

  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three', test: /node_modules[\\/](three|@react-three)/ },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion)/ },
            { name: 'icons', test: /node_modules[\\/](lucide-react|@hugeicons)/ },
          ],
        },
      },
    },
  },
});