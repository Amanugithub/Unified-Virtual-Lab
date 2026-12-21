import { test, expect, type Page } from '@playwright/test'
const visit = (p: Page, id: string) => p.goto('/#/lab/SIM-' + id + '/explore')
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width,
  )
  expect(await page.locator('.display').innerText()).not.toMatch(/NaN|Infinity|undefined/)
}
test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
})
test('wire a circuit and record a voltage, then protect against a short', async ({ page }) => {
  await visit(page, 'PH-18')
  const click = (name: string) => button(page, name).click()
  await click('Build a circuit')
  for (const t of ['D', 'E', 'E', 'F']) await click('Terminal ' + t)
  await click('Voltmeter')
  await click('Terminal D')
  await click('Terminal E')
  await expect(page.locator('.explore-kit')).toContainText('D → E · 6 V')
  await click('Record observation')
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText(/D .*→.* E/)
  await click('Wire')
  await click('Terminal D')
  await click('Terminal F')
  await expect(button(page, 'Record observation')).toBeDisabled()
  await click('Undo connection')
  await expect(button(page, 'Record observation')).toBeEnabled()
  await click('Bridge example')
  await fits(page)
})
test('unknown acid uses the difference between two burette readings', async ({ page }) => {
  await visit(page, 'CH12-07')
  await button(page, 'Identify an unknown').click()
  await expect(page.locator('.display')).not.toContainText('0.128')
  await page.getByLabel('Dispense NaOH').fill('12.8')
  await button(page, 'Dose 0.05 mL').click()
  await page.getByLabel('Your HCl estimate').fill('0.128')
  await button(page, 'Check estimate').click()
  await expect(page.locator('.explore-kit')).toContainText('Within tolerance')
  await button(page, 'Record observation').click()
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('14.05')
  await button(page, 'Repeat sample').click()
  await expect(page.getByLabel('Dispense NaOH')).toHaveValue('0')
  await fits(page)
})
test('gas pressure, temperature and equilibrium predictions', async ({ page }) => {
  await visit(page, 'CH-15')
  await button(page, 'Rigid · 600 K').click()
  await expect(page.locator('.metrics dd').first()).toHaveAttribute('aria-label', '200')
  await fits(page)
  await visit(page, 'CH-18')
  await button(page, 'Explore gas equilibrium').click()
  await button(page, 'Compress to half').click()
  await expect(page.locator('.metrics')).toContainText('Toward dimer')
  await button(page, 'Restore balance').click()
  await button(page, 'Heat to 360 K').click()
  await expect(page.locator('.metrics')).toContainText('Toward monomer')
  await fits(page)
  await button(page, 'Return to rate experiment').click()
  await expect(button(page, 'Add 1 mol/L A')).toBeVisible()
})
test('spectral line, orbital period, solid comparison and minimum cost', async ({ page }) => {
  await visit(page, 'CH-04')
  await button(page, 'Lyman').click()
  await page.getByRole('button', { name: /^2 → 1 ·/ }).click()
  await expect(page.locator('.metrics')).toContainText('Ultraviolet')
  await fits(page)
  await visit(page, 'PH12-08')
  await button(page, 'Mars orbit').click()
  await expect(page.getByText('Third law · compare Earth and Mars')).toBeVisible()
  await expect(page.locator('#a')).toHaveValue('1.523')
  await fits(page)
  await visit(page, 'PH-13')
  await page.getByText('Compare solids at the same starting conditions').click()
  await page.getByRole('button', { name: /^Iron ·/ }).click()
  await expect(page.locator('.metrics dd').last()).toHaveAttribute('aria-label', '448')
  await fits(page)
  await visit(page, 'M-26')
  await button(page, 'Minimum cost').click()
  await page.getByText('Compare corner values').click()
  await expect(page.locator('.metrics')).toContainText('Unique minimum')
  await button(page, 'Three limits').click()
  await expect(page.locator('.math-view')).toContainText('III')
  for (const [part, result] of [
    ['a', 'Unattained supremum'],
    ['b', 'Unique maximum'],
    ['c', 'Unbounded objective'],
  ]) {
    await button(page, 'Exercise 4.7' + part).click()
    await expect(page.locator('.metrics')).toContainText(result)
  }
  await fits(page)
})
test('comparison trials reveal model results on all remaining routes', async ({ page }) => {
  for (const id of [
    'PH-03',
    'M12-06',
    'CH12-02',
    'M-01',
    'PH12-04',
    'PH12-17',
    'CH12-11',
    'M12-15',
    'PH12-12',
    'M12-01',
    'M-09',
    'PH-22',
    'M-19',
    'PH12-14',
    'CH12-03',
  ]) {
    await visit(page, id)
    const panel = page.locator('.trial-set')
    await panel.locator('summary').click()
    await button(page, 'Show model predictions').click()
    await expect(panel.locator('.kit-row span').first()).not.toBeEmpty()
    await panel.locator('.kit-row button').last().click()
    await fits(page)
  }
})
