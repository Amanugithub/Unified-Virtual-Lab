import { test, expect, type Page } from '@playwright/test'
test.use({ viewport: { width: 320, height: 780 }, reducedMotion: 'reduce' })
const click = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).click()
const read = (page: Page, name: string, value: string) =>
  expect(page.locator('.metrics dt[aria-label="' + name + '"] + dd')).toHaveAttribute(
    'aria-label',
    value,
  )
test('industrial scenes show the selected reaction and respond to a new feed', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH-19/explore')
  await click(page, 'Contact feed')
  await click(page, 'Product rich')
  await read(page, 'Direction', 'Reverse')
  await page.goto('/#/lab/SIM-CH12-13/explore')
  await click(page, 'Membrane cell')
  await page.locator('#charge').fill('8')
  await page.locator('#efficiency').fill('100')
  await read(page, 'Hydrogen (mol)', '4')
  await read(page, 'Primary output (g)', '320')
  await expect(page.locator('.bench-eq .katex')).toHaveCount(3)
  await page.goto('/#/lab/SIM-CH12-20/explore')
  await click(page, 'Open air vent')
  await read(page, 'Chamber filled (%)', '0')
  await read(page, 'Gas pressure (kPa)', '100')
  await click(page, 'Close vent')
  await read(page, 'Chamber filled (%)', '58.4087')
})
test('industrial recycling and manufacturing keep mass balances visible on mobile', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-23/explore')
  await click(page, 'Dark mode')
  for (const s of ['Soda ash', 'Limestone', 'Recovery', 'Carbonation']) {
    await click(page, s)
    await expect(page.locator('.bench-eq .katex')).toHaveCount(2)
  }
  await click(page, 'Full recovery')
  await read(page, 'Fresh ammonia (mol)', '0')
  await click(page, 'Match salt to stone')
  await read(page, 'Feed limit', 'Balanced')
  await page.goto('/#/lab/SIM-CH12-26/explore')
  await click(page, 'Ceramics')
  await click(page, 'Dry')
  await read(page, 'Current mass (kg)', '80')
  await click(page, 'Cement')
  await click(page, 'Finish')
  await read(page, 'Current mass (kg)', '70.35')
  await expect(page.locator('#gypsum')).toBeVisible()
  await expect(page.locator('#cullet')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})
