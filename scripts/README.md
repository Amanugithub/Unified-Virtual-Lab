# Project utilities

Run `python3 scripts/import_catalogues.py --check` from the repository root to verify the candidate inventory against both original Markdown catalogues and the textbook manifest. Omit `--check` to regenerate only candidate-inventory.json. If a source changes, review its checksum and line references before revising downstream analyses.

## Production benchmark

With Node 24 and Playwright Chromium and Firefox installed, run `npm run build` and then `node scripts/benchmark.mjs`. The script serves only the production assets on a temporary loopback port, paces requests and responses, and writes timings and resource traces to `tmp/benchmark.json`. It exits unsuccessfully if a threshold is missed. Run separately from other test suites. See [TASK-021](../docs/testing/performance.md) for the CPU and memory limits used in the recorded run.

## Phase 7

Run `node scripts/phase-seven.mjs http://127.0.0.1:4173` against the production preview for the [throttled mobile and camera benchmark](../docs/testing/phase-seven.md). The build uses `scripts/offline-worker.js` as a template for the versioned worker in `dist/sw.js`.
