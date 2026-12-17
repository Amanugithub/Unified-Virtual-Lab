# TASK-021 · Performance, reliability and guest privacy

Tested 17 December 2026 on the production application from `54a6c86` with the verification tools in `8b69d49`. The [SRS](../requirements/srs.md) defines profiles D and L, NFR-03, NFR-04, NFR-07 and NFR-08. Results apply to the tested build and environment. Physical school devices and deployed hosting remain unverified.

## Timing results

The [raw measurements and network traces](benchmark.json) identify the build by SHA-256 over the sorted paths and contents served from dist. Each trace entry gives resource path, start and end times in milliseconds from navigation and encoded body size in bytes. Times below are maxima in milliseconds. For both browsers all five cold filter trials met 5,000 ms, all five selections per activity met 4,000 ms and all 20 edits per activity met 200 ms. The thresholds require four of five and 19 of 20 respectively.

| Browser | Catalogue | ACT-01 open / edit | ACT-02 open / edit | ACT-03 open / edit |
| --- | --- | --- | --- | --- |
| Chromium 160.0.8195.19 | 488.5 | 164 / 27.4 | 174.6 / 28.8 | 163.1 / 28.9 |
| Firefox 162.0 | 590 | 160 / 29 | 157 / 28 | 172 / 38 |

## How to reproduce

Use Node 24 with the locked dependencies and Playwright browsers installed. The recorded run used Node 24.22.2, Vite 7.3.8 and Arch Linux on an Intel Core i5-1235U with 15.3 GiB host RAM. Two logical CPUs on different cores and 4 GiB memory were allocated to the combined server and headless browser scope. This approximates desktop D at 1366 × 768. Graphics hardware and physical display latency were not measured.

```sh
npm run check
systemd-run --user --scope -p MemoryMax=4G taskset -c 0,2 node scripts/benchmark.mjs
npm run test:e2e -- --workers=4
```

Choose available CPU IDs on the test machine. The [benchmark](../../scripts/benchmark.mjs) uses the same loopback server for both engines. It simulates L with a shared 5 Mbit/s download queue for gzip bodies, a 1 Mbit/s upload queue for GET request headers and 100 ms round-trip delay per request. It excludes external DNS, TLS and real network variability. Each selection starts in its own empty context. The catalogue timer runs from navigation until the Free Fall filter leaves one correct result. Selection runs from click through an enabled visible control and populated readings on the next animation frame.

For each lab the benchmark records 20 rows and then makes 20 distinct edits. The probes check the free-fall position curve after changing initial velocity, the secant marker after changing h and the pH scale marker after changing concentration. Both metrics and the graphic must change. The next animation callback after detecting both updates gives a conservative frame-based estimate of the first paint. A missing update counts as a 5,000 ms timeout. These are synthetic input-to-frame timings.

## Session checks

- **NFR-08 and AC-05.** [Free fall and pH](../../e2e/review.spec.ts) and [derivatives](../../e2e/labs.spec.ts) compare every saved cell in order after reset, ten mode changes and a round trip through the library. Each starts with 50 distinct observations. Each also checks its input column against the generated sequence.
- **AC-11.** [Recovery tests](../../e2e/session.spec.ts) abort the first pH module request after a free-fall capture. Retry yielded an empty pH table and preserved the free-fall row. Releasing a delayed pH request after opening derivatives left derivatives active.
- **NFR-07 and AC-08.** The [guest test](../../e2e/session.spec.ts) exercises search, a custom seed, batch output, a changed concentration and guided credit. Both browsers made only same-origin static GET requests with no query or body. Routes contained only catalogue or lab and mode identifiers. No console messages, page errors or WebSocket connections were observed. Cookies, local and session storage, IndexedDB, Cache Storage and service worker registrations were empty before input, during use and after ending the session. A separate tab started empty. End session cleared rows, filters and credit and restored the default seed. [Lifecycle coverage](../../e2e/labs.spec.ts) also exercises cancellation, isolated clearing and refresh.
