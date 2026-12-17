import { test, expect } from '@playwright/test'
function investigation(
  id: string,
  presets: string[],
  initial: string,
  edge: string,
  result: string,
) {
  test(id + ' validates, records distinct trials and restarts on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/#/lab/' + id + '/explore')
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    const record = button('Record observation')
    await expect(page.locator('.metrics')).toContainText(initial)
    await button(edge).click()
    await expect(page.locator('.metrics')).toContainText(result)
    await page.getByRole('spinbutton').first().fill('')
    await expect(record).toBeDisabled()
    await button('Reset').click()
    await page.getByRole('link', { name: 'Experiment' }).click()
    await expect(page.locator('.guide .instruction')).toBeVisible()
    for (const [i, name] of presets.entries()) {
      await button(name).press('Enter')
      await record.press('Enter')
      await expect(page.locator('.readings tbody tr')).toHaveCount(i === 0 ? 1 : i + 2)
      if (!i) {
        await record.press('Enter')
        await expect(page.locator('.readings tbody tr')).toHaveCount(2)
      }
      await expect(page.locator('.earned')).toHaveCount(i + 1)
    }
    while (await button('Next step').count()) await button('Next step').press('Enter')
    await button('I’ve answered the question').press('Enter')
    await expect(page.getByText('Completed', { exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
    await button('Restart guide').press('Enter')
    await expect(page.locator('.earned')).toHaveCount(0)
    await page.getByRole('link', { name: 'Explore' }).click()
    await expect(page.locator('.readings tbody tr')).toHaveCount(presets.length + 1)
  })
}
investigation(
  'SIM-PH-13',
  ['Example 5.7', 'Double water'],
  '22.4',
  'Equal temperatures',
  'Indeterminate',
)
investigation(
  'SIM-PH12-17',
  ['Weigh in air', 'Immerse in water'],
  '19.6',
  'Coin in water',
  '10.3976',
)
investigation(
  'SIM-CH-15',
  ['Start volume', 'Half volume', '100 kPa · 300 K', '100 kPa · 600 K'],
  '100',
  'Half volume',
  '200',
)
investigation('SIM-CH-04', ['3 → 2', 'Reverse'], '656.', 'Same level', 'No photon')
