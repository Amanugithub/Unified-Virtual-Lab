// Run after npm run build. Static local host with a shared, paced link for both engines.
import { chromium, firefox } from '@playwright/test'
import { createServer } from 'node:http'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { extname } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { once } from 'node:events'
import { cpus, totalmem, release } from 'node:os'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const files = new Map()
const hash = createHash('sha256')
for (const path of readdirSync('dist', { recursive: true }).sort()) {
  const type = {
    '.js': 'text/javascript',
    '.html': 'text/html',
    '.svg': 'image/svg+xml',
    '.css': 'text/css',
    '.woff2': 'font/woff2',
  }[extname(path)]
  if (!type) continue
  const bytes = readFileSync('dist/' + path)
  hash.update(path).update(bytes)
  files.set('/' + path, { type, data: gzipSync(bytes) })
}
let upstream = 0,
  downstream = 0
const server = createServer(async (req, res) => {
  const file = files.get(req.url === '/' ? '/index.html' : req.url)
  if (!file) {
    res.writeHead(404).end()
    return
  }
  const size = Buffer.byteLength(
    req.method + ' ' + req.url + ' HTTP/1.1\r\n' + req.rawHeaders.join('\r\n') + '\r\n\r\n',
  )
  upstream = Math.max(upstream, performance.now()) + size / 125
  await sleep(upstream - performance.now() + 100)
  res.writeHead(200, {
    'content-type': file.type,
    'content-encoding': 'gzip',
    'content-length': file.data.length,
    'cache-control': 'no-store',
  })
  for (let i = 0; i < file.data.length; i += 8192) {
    const chunk = file.data.subarray(i, i + 8192)
    downstream = Math.max(downstream, performance.now()) + chunk.length / 625
    await sleep(downstream - performance.now())
    res.write(chunk)
  }
  res.end()
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const url = 'http://127.0.0.1:' + server.address().port
const viewport = { width: 1366, height: 768 }
const report = {
  build: hash.digest('hex'),
  cpu: cpus()[0].model,
  hostRAM: totalmem(),
  kernel: release(),
  viewport,
  engines: {},
}
const labs = [
  ['SIM-PH-03', 'velocity', '.plots polyline', (i) => String((i + 1) / 10)],
  ['SIM-M12-06', 'h', '.display circle[r="6"]', (i) => String((i + 1) / 100)],
  ['SIM-CH12-02', 'h', '.scale i', (i) => String((i + 1) / 1000)],
]
async function measureEdits(page, field, marker, value) {
  const input = page.locator('#' + field)
  for (let i = 0; i < 20; i++) {
    await input.fill(value(i))
    await page.getByRole('button', { name: 'Record observation', exact: true }).click()
  }
  assert.equal(await page.locator('tbody tr').count(), 20)
  const times = []
  for (let i = 20; i < 40; i++) {
    await input.evaluate((element, marker) => {
      const read = () => document.querySelector('.display .metrics').textContent
      const draw = () => document.querySelector(marker).outerHTML
      const old = read(),
        graphic = draw()
      window.edit = new Promise((resolve) =>
        element.addEventListener(
          'input',
          (event) => {
            function check() {
              if (read() !== old && draw() !== graphic) {
                // The following frame bounds the first paint of both updated elements.
                requestAnimationFrame(() => resolve(performance.now() - event.timeStamp))
              } else requestAnimationFrame(check)
            }
            requestAnimationFrame(check)
          },
          { once: true, capture: true },
        ),
      )
    }, marker)
    await input.fill(value(i))
    times.push(
      await page.evaluate(() =>
        Promise.race([
          window.edit,
          new Promise((resolve) => setTimeout(() => resolve(5000), 5000)),
        ]),
      ),
    )
  }
  return times
}
let passed = true
try {
  for (const engine of [chromium, firefox]) {
    const browser = await engine.launch()
    try {
      const result = (report.engines[engine.name()] = {
        version: browser.version(),
        runs: [],
        edits: {},
      })
      for (let i = 0; i < 5; i++) {
        const run = { open: {}, trace: {} }
        result.runs.push(run)
        for (const [id, field, marker, value] of labs) {
          const page = await browser.newPage({ viewport })
          await page.goto(url, { waitUntil: 'commit' })
          if (id === labs[0][0]) {
            await page.getByRole('searchbox').fill('Free Fall')
            await page.waitForFunction(
              () =>
                document.querySelectorAll('.catalogue a').length === 1 &&
                document.querySelector('.catalogue a').href.includes('SIM-PH-03'),
            )
            run.filter = await page.evaluate(() => performance.now())
            await page.getByRole('searchbox').fill('')
          }
          const link = page.locator('li a[href="#/lab/' + id + '/explore"]')
          await link.waitFor()
          await link.evaluate((el) =>
            el.addEventListener(
              'click',
              (e) => {
                window.start = e.timeStamp
              },
              { capture: true, once: true },
            ),
          )
          await link.click()
          await page.waitForFunction(
            () =>
              document.querySelector('.field input:enabled')?.getBoundingClientRect().width > 0 &&
              document.querySelector('.display .metrics dd'),
          )
          run.open[id] = await page.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => resolve(performance.now() - window.start)),
              ),
          )
          if (i === 4) result.edits[id] = await measureEdits(page, field, marker, value)
          run.trace[id] = await page.evaluate(() =>
            [
              ...performance.getEntriesByType('navigation'),
              ...performance.getEntriesByType('resource'),
            ].map((r) => [
              new URL(r.name).pathname,
              Math.round(r.startTime),
              Math.round(r.responseEnd),
              r.encodedBodySize,
            ]),
          )
          await page.close()
        }
        console.log(engine.name(), i + 1, run.filter, run.open)
      }
      passed &&= result.runs.filter((r) => r.filter <= 5000).length >= 4
      for (const [id] of labs) {
        console.log(engine.name(), id, result.edits[id].length, Math.max(...result.edits[id]))
        passed &&=
          result.runs.filter((r) => r.open[id] <= 4000).length >= 4 &&
          result.edits[id].filter((t) => t <= 200).length >= 19
      }
    } finally {
      await browser.close()
    }
  }
  mkdirSync('tmp', { recursive: true })
  writeFileSync(
    'tmp/benchmark.json',
    JSON.stringify(report, (_, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v), 2) +
      '\n',
  )
  assert.ok(passed, 'SRS performance thresholds missed. See tmp/benchmark.json')
} finally {
  server.close()
}
