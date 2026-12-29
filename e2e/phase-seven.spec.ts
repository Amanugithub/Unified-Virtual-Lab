import { test, expect, type Page } from '@playwright/test'

async function offlinePanel(page: Page) {
  await page.getByRole('button', { name: 'Help', exact: true }).click()
  await page.getByText('Offline labs', { exact: true }).click()
}

test('opt-in download opens an unvisited lab offline and can be removed', async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 720 })
  await page.goto('/')
  await offlinePanel(page)
  await page.getByRole('button', { name: 'Download labs' }).click()
  await expect(page.getByText('Ready offline')).toBeVisible({ timeout: 20000 })
  const files = await page.evaluate(async () => {
    const [key] = await caches.keys()
    return (await (await caches.open(key)).keys()).map((r) => new URL(r.url).pathname)
  })
  expect(files.length).toBeGreaterThan(90)
  expect(
    files.every((path) => /^\/(assets\/|index\.html$|(?:brand|valley|tower)\.svg$)/.test(path)),
  ).toBeTruthy()
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByText(/You’re offline/)).toBeVisible()
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
  await expect
    .poll(() =>
      page
        .locator('.wordmark img:visible')
        .evaluate((img) => (img as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0)
  await page.goto('/#/lab/SIM-PH12-10/explore')
  await page.getByRole('button', { name: 'Moon', exact: true }).click()
  await expect(page.locator('#radius')).toHaveValue('0.273')
  await page.goto('/#/lab/SIM-CH-06/explore')
  await page.getByRole('button', { name: 'Build carbon' }).click()
  await expect(page.locator('.orbital-board')).toContainText('0 / 6 electrons')
  await page.goto('/#/lab/SIM-PH12-30/explore')
  await page.getByRole('button', { name: 'Open diode 3' }).click()
  await expect(page.locator('.instrument-note')).toContainText('negative half-cycle')
  await page.goto('/#/lab/SIM-CH-05/explore')
  await expect(page.locator('.orbit-globe')).toBeVisible()
  await page.goto('/#/lab/SIM-PH-03/explore')
  await page.getByRole('button', { name: 'Record observation' }).click()
  await expect(page.locator('tbody tr').first()).toBeVisible()
  await context.setOffline(false)
  await expect(page.getByText(/You’re offline/)).toHaveCount(0)
  await offlinePanel(page)
  await page.getByRole('button', { name: 'Remove download' }).click()
  await expect(page.getByRole('button', { name: 'Download labs' })).toBeEnabled()
  expect(await page.evaluate(() => caches.keys())).toEqual([])
  await page.reload()
  expect(
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length),
  ).toBe(0)
})

test('jump links, search and camera shortcuts work from the keyboard', async ({ page }) => {
  await page.goto('/')
  const search = page.getByRole('searchbox')
  await expect(search).toBeVisible()
  await page.keyboard.press('Alt+Shift+KeyF')
  await expect(search).toBeFocused()
  await search.fill('Atomic Orbitals')
  await page.locator('.lab-tile').press('Enter')
  const globe = page.locator('.orbit-globe')
  await expect(globe).toBeVisible()
  for (const name of ['Simulation', 'Parameters', 'Observations']) {
    await page.getByRole('link', { name: 'Jump to ' + name.toLowerCase() }).press('Enter')
    await expect(page.locator('#' + name)).toBeFocused()
  }
  const zoom = page.getByRole('slider', { name: 'Model zoom' })
  await globe.press('=')
  await expect(zoom).toHaveValue('1.05')
  await globe.press('Home')
  await expect(zoom).toHaveValue('1')
})

test('a failed account bundle can be retried without refreshing the session', async ({ page }) => {
  await page.route('**/assets/account-*.js', (route) => route.abort(), { times: 1 })
  await page.goto('/#/student')
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.locator('main h1')).toBeVisible()
})
test('incomplete downloads are discarded and can be retried', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Worker request interception uses Chromium.')
  await page.goto('/')
  await offlinePanel(page)
  await context.route(
    '**/assets/account-*.js',
    (route) => route.fulfill({ contentType: 'text/html', body: 'missing' }),
    { times: 1 },
  )
  const download = page.getByRole('button', { name: 'Download labs' })
  await download.click()
  await expect(page.getByText(/Download interrupted/)).toBeVisible({ timeout: 10000 })
  expect(await page.evaluate(() => caches.keys())).toEqual([])
  await download.click()
  await expect(page.getByText('Ready offline')).toBeVisible({ timeout: 20000 })
})

test('spin pauses off screen and resumes with the cloud visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 680 })
  await page.goto('/#/lab/SIM-CH-05/explore')
  const globe = page.locator('.orbit-globe')
  const axis = globe.locator('.axis-compass')
  const original = await axis.innerHTML()
  await page.getByRole('button', { name: 'Spin model' }).click()
  await expect.poll(() => axis.innerHTML()).not.toEqual(original)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(globe).not.toBeInViewport()
  const stable = () =>
    axis.evaluate(async (el) => {
      const initial = el.innerHTML
      for (let i = 0; i < 8; i++) await new Promise(requestAnimationFrame)
      return el.innerHTML === initial
    })
  await expect.poll(stable).toBe(true)
  const paused = await axis.innerHTML()
  await globe.scrollIntoViewIfNeeded()
  await expect.poll(() => axis.innerHTML()).not.toEqual(paused)
})
