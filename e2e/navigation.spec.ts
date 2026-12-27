import { test, expect } from '@playwright/test'

test('the scene and playback controls share a viewport and the clock stays with the graphs', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 720 })
    await page.goto('/#/lab/SIM-PH-03/explore')
    await page.evaluate(() => window.scrollTo(0, 0))
    const bar = page.locator('.transport')
    await expect(bar).toBeInViewport({ ratio: 1 })
    await expect(page.locator('.drop-scene')).toBeInViewport({ ratio: 1 })
    await bar.getByRole('button', { name: width === 320 ? 'Play' : 'Resume', exact: true }).click()
    await bar.getByRole('button', { name: 'Pause' }).click()
    await page.locator('.plots').evaluate((el) => el.scrollIntoView())
    await expect(bar).toBeInViewport({ ratio: 1 })
    await bar.getByRole('button', { name: /Step/ }).click()
    // A tall desktop viewport can show the page footer and the plots simultaneously.
    await page.setViewportSize({ width, height: 440 })
    await page
      .locator('.metrics')
      .first()
      .evaluate((el) => el.scrollIntoView())
    await expect(bar).not.toBeInViewport()
  }
})

test('phone navigation, help topics and touch feedback work without selecting Orbit', async ({
  browser,
}) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 680 }, hasTouch: true })
  await page.goto('/')
  const header = page.locator('header')
  const help = header.getByRole('button', { name: 'Help', exact: true })
  await help.tap()
  const dialog = page.getByRole('dialog')
  await dialog.getByText('Record and compare trials', { exact: true }).tap()
  await expect(dialog.getByText(/Choose Compare trials/)).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).tap()
  await header.getByRole('link', { name: 'My discoveries' }).tap()
  const orbit = page.getByRole('button', { name: 'Say hi to Orbit' })
  await orbit.tap()
  await expect(orbit.locator('svg')).toHaveAttribute('data-mood', 'winking')
  await expect(orbit).toHaveCSS('user-select', 'none')
  expect(
    await orbit.evaluate((el) =>
      getComputedStyle(el).getPropertyValue('-webkit-tap-highlight-color'),
    ),
  ).toMatch(/^$|transparent|rgba\(0, 0, 0, 0\)/)
  await page.close()
})

test('path search survives viewing a guide and can filter by visited labs', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH-03/explore')
  await page.locator('.drop-scene').waitFor()
  await page.getByRole('link', { name: 'Simulation library' }).click()
  await page.getByRole('button', { name: 'Learning paths' }).click()
  const search = page.getByRole('searchbox', { name: 'Search learning paths' })
  await search.fill('free fall')
  await page.getByRole('button', { name: 'Visited paths' }).click()
  await expect(page.locator('.path-card')).toHaveCount(1)
  await page.locator('.path-card').click()
  await expect(page.locator('.path-guide a')).toHaveCount(5)
  await page.getByRole('button', { name: 'All paths' }).click()
  await expect(search).toHaveValue('free fall')
  await expect(page.getByRole('button', { name: 'Visited paths' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})
