import { expect, test } from '@playwright/test'
import { catalogue } from '../src/simulations/catalogue'

test('all explore scenes fit the viewport and render readings and formulas', async ({
  page,
  browserName,
}) => {
  test.setTimeout(180000)
  const width = browserName === 'chromium' ? 360 : 1280
  await page.setViewportSize({ width, height: 820 })
  // These scenes use trial runs, wiring, picking or 3D rotation instead.
  const otherControls = [8, 19, 36, 37, 39, 45, 51, 57, 68]
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(page.url() + ' ' + e.message))
  for (const lab of catalogue) {
    const href = '#/lab/' + lab.id + '/explore'
    await page.goto('/' + href)
    await expect(page.locator('nav a.active')).toHaveAttribute('href', href)
    await expect(page.locator('.display .metrics'), lab.id).toBeVisible()
    if (lab.activity === 'ACT-09') await page.getByText('Aim by dragging the velocity tip').click()
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    await expect.soft(page.locator('.katex-error'), lab.id).toHaveCount(0)
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth), lab.id)
      .toBeLessThanOrEqual(width)
    const number = Number(lab.activity.slice(4))
    if (number <= 90 && !otherControls.includes(number)) {
      await expect.soft(page.locator('.display [data-handle]').first(), lab.id).toBeVisible()
    }
  }
  expect(errors).toEqual([])
})
