import { expect, test } from '@playwright/test'

test('a student can build carbon and fix a Hund violation by moving one electron', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH-06/explore')
  await page.getByRole('button', { name: 'Build carbon' }).click()
  const spin = async (orbital: string, dir: string) =>
    page
      .getByRole('group', { name: orbital, exact: true })
      .getByRole('button', { name: dir, exact: true })
      .click()
  for (const name of ['1s orbital 1', '2s orbital 1', '2p orbital 1']) {
    await spin(name, '↑')
    await spin(name, '↓')
  }
  const check = page.locator('.bench-note')
  await expect(check).toContainText('Check Hund')
  await spin('2p orbital 1', '↓')
  await expect(check).toContainText('Check electron count')
  await spin('2p orbital 3', '↑')
  await expect(check).toContainText('Ground state')
  await expect(page.locator('.metrics dt[aria-label="Configuration"] + dd')).toHaveAttribute(
    'aria-label',
    '1s² 2s² 2p²',
  )
  await page.getByRole('button', { name: 'Record observation' }).click()
  await expect(page.locator('tbody tr').first()).toContainText('Ground state')
})
test('the valve, disc and sealed models diverge on the same heating run', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-20/explore')
  await page.locator('#temp').fill('600')
  const gauge = page.locator('.metrics dt[aria-label="Gauge pressure (kPa)"] + dd')
  await expect(gauge).toHaveAttribute('aria-label', '200')
  await page.getByRole('button', { name: 'Fit valve' }).click()
  await expect(gauge).toHaveAttribute('aria-label', '125')
  await page.getByRole('button', { name: 'Fit disc' }).click()
  await expect(gauge).toHaveAttribute('aria-label', '0')
  await page.getByRole('button', { name: 'Rewind', exact: true }).click()
  await expect(gauge).toHaveAttribute('aria-label', '50')
})
test('electrode changes and chloride concentration select the half reactions', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH12-10/explore')
  for (const [name, product] of [
    ['Copper transfer', 'Copper dissolves'],
    ['Dilute salt', 'Oxygen'],
    ['Concentrated salt', 'Chlorine'],
  ]) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(page.locator('.metrics')).toContainText(product)
    await expect(page.locator('.bench-eq .katex')).toHaveCount(2)
  }
})
