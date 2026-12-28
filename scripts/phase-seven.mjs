import { chromium } from 'playwright'
const browser = await chromium.launch()
try {
  for (let i = 0; i < 5; i++) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    })
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await client.send('Network.enable')
    await client.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 100,
      downloadThroughput: 625000,
      uploadThroughput: 125000,
    })
    await page.goto(process.argv[2], { waitUntil: 'domcontentloaded' })
    await page.getByRole('searchbox').fill('Free Fall')
    await page
      .locator('.results [role=status]')
      .getByText('1 simulation', { exact: true })
      .waitFor()
    console.log(
      await page.evaluate(() => ({
        ms: Math.round(performance.now()),
        bytes: performance
          .getEntries()
          .filter((e) => ['navigation', 'resource'].includes(e.entryType))
          .reduce((n, e) => n + e.encodedBodySize, 0),
      })),
    )
    if (i < 3) {
      await page.goto(new URL('/#/lab/SIM-CH-05/explore', process.argv[2]).href)
      await page.getByRole('button', { name: 'Spin model' }).click()
      await page.locator('.orbit-globe').scrollIntoViewIfNeeded()
      await page.waitForTimeout(500)
      console.log(
        'Camera updates per second',
        await page.evaluate(async () => {
          let updates = 0
          const observer = new MutationObserver(() => updates++)
          observer.observe(document.querySelector('.orbit-globe .axis-compass'), {
            attributes: true,
            subtree: true,
          })
          const start = performance.now()
          await new Promise((done) => setTimeout(done, 2000))
          observer.disconnect()
          return Math.round((1000 * updates) / (performance.now() - start))
        }),
      )
    }
    await page.close()
  }
} finally {
  await browser.close()
}
