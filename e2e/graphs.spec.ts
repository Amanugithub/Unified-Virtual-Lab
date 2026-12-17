import { expect, test } from '@playwright/test'
import { catalogue } from '../src/simulations/catalogue'

test('every lab renders local KaTeX with MathML and labelled plots', async ({ page }) => {
  test.setTimeout(60000)
  await page.setViewportSize({ width: 360, height: 800 })
  for (const { id } of catalogue) {
    await page.goto('/#/lab/' + id + '/explore')
    await expect(page.locator('nav a.active')).toHaveAttribute('href', '#/lab/' + id + '/explore')
    await expect(page.locator('.equations .katex-html').first()).toBeVisible()
    await expect(page.locator('.equations math').first()).toBeAttached()
    await expect(page.locator('.katex-error')).toHaveCount(0)
    for (const plot of await page.locator('.plot').all()) {
      await expect(plot.locator('.plot-key')).not.toBeEmpty()
      const surface = plot.locator('.plot-surface')
      await surface.press('ArrowRight')
      await expect(plot.locator('.probe.active')).toBeVisible()
      await expect(plot.locator('.probe')).not.toContainText(/NaN|Infinity/)
      await surface.press('Escape')
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth), id).toBeLessThanOrEqual(
      360,
    )
  }
})

test('a keyboard probe snaps to a term, pins and clears without recording', async ({ page }) => {
  await page.goto('/#/lab/SIM-M12-01/experiment')
  const graph = page.locator('.plot-surface')
  await graph.press('End')
  const reading = page.locator('.probe')
  await expect(reading).toContainText('Term 17')
  await expect(reading).toContainText('Partial sum 57')
  await graph.press('ArrowLeft')
  await expect(reading).toContainText('Term 14')
  await graph.press('Enter')
  await page.mouse.move(0, 0)
  await expect(reading).toContainText('Partial sum 40')
  await page.getByRole('button', { name: 'Clear probe' }).click()
  await expect(page.locator('.probe.active')).toHaveCount(0)
  await expect(page.locator('.earned')).toHaveCount(0)
  await expect(page.getByText('No observations yet')).toBeVisible()
})

test.describe('Touch plots', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 800 } })
  test('tap preserves the selected graph reading after leaving the plot', async ({ page }) => {
    await page.goto('/#/lab/SIM-PH12-12/explore')
    await page.locator('.plot-surface').tap()
    await expect(page.locator('.probe')).toContainText('Gauge pressure')
    await expect(page.getByRole('button', { name: 'Clear probe' })).toBeVisible()
    await expect(page.locator('#level')).toHaveValue('0.55')
  })
})
test('hover displays both curves at a selected time', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH-18/explore')
  const plot = page.locator('.plot').first()
  await plot.locator('.plot-surface').hover()
  await expect(plot.locator('.probe')).toContainText(/A .*1.*B .*2/)
  await page.mouse.move(0, 0)
  await expect(plot.locator('.probe.active')).toHaveCount(0)
})

test('pH indicator transitions stay inline on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/#/lab/SIM-CH12-02/explore')
  const transition = page.locator('.indicator small').first()
  await expect(transition.locator('.formula')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  expect(await transition.evaluate((el) => el.clientHeight)).toBeLessThan(30)
})
