import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
const proxy = { '/api': 'http://127.0.0.1:3100' }
export default defineConfig({
  server: { proxy },
  preview: { proxy },
  base: './',
  plugins: [react()],
  // Keep the stable React runtime cacheable across catalogue and interface updates.
  build: {
    rollupOptions: {
      output: { manualChunks: { 'react-runtime': ['react', 'react-dom/client'] } },
    },
  },
  test: { include: ['src/**/*.test.{ts,tsx}'] },
})
