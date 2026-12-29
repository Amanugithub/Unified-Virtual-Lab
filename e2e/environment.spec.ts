import { test, expect } from '@playwright/test'
test.use({ viewport: { width: 320, height: 780 }, reducedMotion: 'reduce' })
test('atmosphere scenarios switch controls, formulas and measurable responses', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-33/explore')
  await page.getByRole('button', { name: 'Dark mode' }).click()
  for (const [name, metric, expected] of [
    ['Urban smog', 'Smog index', '0'],
    ['Ozone layer', 'Ozone remaining (%)', '100'],
  ]) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(page.locator('#litres')).toHaveCount(0)
    await page.locator('#sun').fill('0')
    await expect(page.locator('.metrics dt[aria-label="' + metric + '"] + dd')).toHaveAttribute(
      'aria-label',
      expected,
    )
    await expect(page.locator('.bench-eq .katex')).toHaveCount(2)
    await page.locator('#sun').fill('100')
    await expect(page.locator('.metrics dt[aria-label="' + metric + '"] + dd')).not.toHaveAttribute(
      'aria-label',
      expected,
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
})
test('polymer feed changes bond identity and repeat mass', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH12-29/explore')
  await page.getByRole('button', { name: 'PET', exact: true }).click()
  await page.getByRole('button', { name: 'Add link' }).click()
  await expect(page.locator('#links')).toHaveValue('6')
  await expect(page.locator('.metrics')).toContainText('192')
  await expect(page.locator('.bench-eq .katex')).toHaveCount(2)
})
test('greenhouse mixture combines three optical depths and switches back to direct control', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-31/explore')
  await page.getByRole('button', { name: 'Mix gases', exact: true }).click()
  for (const key of ['carbon', 'methane', 'vapour']) await page.locator('#' + key).fill('0')
  const absorption = page.locator('.metrics dt[aria-label="Effective absorption (%)"] + dd')
  await expect(absorption).toHaveAttribute('aria-label', '0')
  await page.locator('#carbon').fill('1')
  await expect(absorption).toHaveAttribute('aria-label', '63.2121')
  await page.getByRole('button', { name: 'Stronger layer' }).click()
  await expect(page.locator('#absorption')).toHaveValue('90')
})
