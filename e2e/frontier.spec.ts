import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { catalogue } from '../src/simulations/catalogue'
test.use({ viewport: { width: 360, height: 780 }, reducedMotion: 'reduce' })
test('the new labs record two trials and compare on a phone', async ({ page }) => {
  test.setTimeout(90000)
  for (const { id } of catalogue.slice(60, 75)) {
    await test.step(id, async () => {
      await page.goto('/#/lab/' + id + '/explore')
      const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
      await click('Record observation')
      await page.locator('.field input[type=range]').first().press('ArrowRight')
      await click('Record observation')
      await click('Compare trials')
      await expect(page.locator('.comparison')).toBeVisible()
      await expect(page.locator('.katex-error')).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        360,
      )
    })
  }
})
test('manual spins change the magnetic configuration and can be reset', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH-13/explore')
  await page.getByRole('button', { name: 'Start empty' }).click()
  await page.getByRole('button', { name: 'Orbital 1 up', exact: true }).click()
  await expect(page.locator('.metrics dt[aria-label="Bond order"] + dd')).toHaveAttribute(
    'aria-label',
    '0.5',
  )
  await page.getByRole('button', { name: 'Show ground filling' }).click()
  await expect(page.getByText('Ground filling · diamagnetic')).toBeVisible()
})
test('custom derivative rules produce a slope and a downloadable observation', async ({ page }) => {
  await page.goto('/#/lab/SIM-M12-09/explore')
  await page.getByRole('button', { name: 'Write two functions' }).click()
  await page.locator('.lab-task input').first().fill('x^3')
  await expect(page.locator('.metrics dt[aria-label="Slope"] + dd')).toHaveAttribute(
    'aria-label',
    '7',
  )
  await page.getByRole('button', { name: 'Record observation' }).click()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download report' }).click()
  expect(await readFile(await (await download).path(), 'utf8')).toContain('x^3')
})
