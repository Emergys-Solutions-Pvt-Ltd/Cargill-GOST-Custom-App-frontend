import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: [
        { find: '@', replacement: path.resolve(import.meta.dirname, 'src') },
        // Radix uses our CSP-safe copy (see src/lib/removeScroll.jsx); the exact match leaves its deep import alone
        { find: /^react-remove-scroll$/, replacement: path.resolve(import.meta.dirname, 'src/lib/removeScroll.jsx') },
      ],
    },
    server: {
      // Invoice Processing uses 5173 / 4000, so both apps can run side by side
      port: 5174,
      proxy: {
        // Forward API calls (and signed PDF links) to the Express backend
        '/api': {
          target: env.VITE_API_PROXY_TARGET || 'http://localhost:4200',
          changeOrigin: true,
        },
      },
    },
  }
})
