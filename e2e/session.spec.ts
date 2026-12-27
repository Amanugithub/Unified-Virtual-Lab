import { expect, test } from '@playwright/test'

test('a failed module fetch can be retried without changing either table', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH-03/explore')
  await page.getByRole('button', { name: 'Record observation' }).click()
  const rows = page.locator('tbody tr')
  const saved = await rows.allTextContents()
  await page.route('**/assets/ph-*.js', (route) => route.abort(), { times: 1 })
  await page.goto('/#/lab/SIM-CH12-02/explore')
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.getByText('No observations yet')).toBeVisible()
  await page.goto('/#/lab/SIM-PH-03/explore')
  await expect(rows).toHaveText(saved)
})

test('late module responses cannot replace the active lab', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/assets/ph-*.js', async (route) => {
    await gate
    await route.continue()
  })
  const pending = page.waitForRequest('**/assets/ph-*.js')
  await page.goto('/#/lab/SIM-CH12-02/explore', { waitUntil: 'commit' })
  await pending
  await page.goto('/#/lab/SIM-M12-06/explore', { waitUntil: 'commit' })
  await expect(page.locator('#a')).toBeVisible()
  const done = page.waitForResponse('**/assets/ph-*.js')
  release()
  await done
  await page.waitForLoadState('networkidle')
  await expect(page.locator('#a')).toBeVisible()
  await expect(page.locator('#temperature')).toHaveCount(0)
})

test('guest inputs, batch and guide progress stay in this page only', async ({
  page,
  context,
  baseURL,
}) => {
  const violations: string[] = []
  context.on('request', (req) => {
    const u = new URL(req.url())
    if (
      u.origin !== baseURL ||
      u.search ||
      req.method() !== 'GET' ||
      req.postData() !== null ||
      !/^\/(assets\/[\w.-]+\.(js|css|woff2)|brand\.svg|tower\.svg|valley\.svg)?$/.test(u.pathname)
    )
      violations.push('unexpected request')
  })
  page.on('framenavigated', (frame) => {
    if (
      !/^\/(#\/?(lab\/SIM-[A-Z0-9-]+\/(explore|experiment))?)?$/.test(
        frame.url().slice(baseURL!.length),
      )
    )
      violations.push('unexpected route')
  })
  page.on('console', (m) => violations.push('console ' + m.type()))
  page.on('pageerror', () => violations.push('page error'))
  page.on('websocket', () => violations.push('websocket'))
  const inspect = async () => {
    expect(await context.cookies()).toEqual([])
    expect(
      await page.evaluate(async () => [
        // The homepage stores only its featured card ID, never the guest workspace.
        Object.entries(localStorage),
        sessionStorage.length,
        (await indexedDB.databases()).length,
        (await caches.keys()).length,
        (await navigator.serviceWorker.getRegistrations()).length,
      ]),
    ).toEqual([[['uvl.lastFeature', 'SIM-PH-03']], 0, 0, 0, 0])
    expect(violations).toEqual([])
  }
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const seeded = '/#/lab/SIM-M-13/experiment'
  const ph = '/#/lab/SIM-CH12-02/experiment'
  await page.goto('/')
  await inspect()
  await page.getByRole('searchbox').fill('guest-probe')
  await page.goto(seeded)
  await page.locator('#seed').fill('8723')
  await button('Run batch').click()
  await button('Record observation').click()
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('8723')
  await page.goto(ph)
  await button('Record observation').click()
  await expect(page.locator('.earned')).toHaveCount(1)
  await page.locator('#h').fill('0.000314159')
  await button('Record observation').click()
  await inspect()
  const tab = await context.newPage()
  await tab.goto(ph)
  await expect(tab.getByText('No observations yet')).toBeVisible()
  await tab.close()
  await expect(page.locator('tbody tr')).toHaveCount(2)
  page.once('dialog', (dialog) => dialog.accept())
  await button('End session').click()
  await expect(page.getByRole('searchbox')).toHaveValue('')
  await inspect()
  for (const route of [ph, seeded]) {
    await page.goto(route)
    await expect(page.getByText('No observations yet')).toBeVisible()
    await expect(page.locator('.earned')).toHaveCount(0)
  }
  await expect(page.locator('#seed')).toHaveValue('42')
  await inspect()
})
