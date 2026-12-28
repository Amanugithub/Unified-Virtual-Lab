import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
const proxy = { '/api': 'http://127.0.0.1:3100' }
export default defineConfig({
  server: { proxy },
  preview: { proxy },
  base: './',
  plugins: [
    react(),
    {
      name: 'offline-labs',
      apply: 'build',
      writeBundle({ dir }) {
        if (!dir) throw Error('Missing output directory')
        const files = [
          'index.html',
          'brand.svg',
          'tower.svg',
          'valley.svg',
          ...readdirSync(join(dir, 'assets'))
            .filter((file) => /\.(js|css|woff2?|ttf)$/.test(file))
            .sort()
            .map((file) => 'assets/' + file),
        ]
        const template = readFileSync(
          new URL('./scripts/offline-worker.js', import.meta.url),
          'utf8',
        )
        const hash = createHash('sha256').update(template)
        for (const file of files) hash.update(file).update(readFileSync(join(dir, file)))
        writeFileSync(
          join(dir, 'sw.js'),
          template
            .replace('BUILD_VERSION', hash.digest('hex'))
            .replace("['BUILD_FILES']", JSON.stringify(files)),
        )
      },
    },
  ],
  // Keep the stable React runtime cacheable across catalogue and interface updates.
  build: {
    rollupOptions: {
      output: { manualChunks: { 'react-runtime': ['react', 'react-dom/client'] } },
    },
  },
  test: { include: ['src/**/*.test.{ts,tsx}'] },
})
