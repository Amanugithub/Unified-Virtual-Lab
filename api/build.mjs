import { build } from 'esbuild'
await build({
  entryPoints: ['api/main.ts'],
  platform: 'node',
  target: 'node24',
  format: 'esm',
  bundle: true,
  alias: { 'katex/dist/katex.min.css': './src/style.css' },
  packages: 'external',
  tsconfig: 'api/tsconfig.json',
  loader: { '.css': 'empty' },
  outfile: 'build/api.mjs',
})
