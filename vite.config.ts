import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tanstackRouter({
      routesDirectory: './app',
      generatedRouteTree: './routeTree.gen.ts'
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.')
    }
  }
});
