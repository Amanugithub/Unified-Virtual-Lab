import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
test('parameter explanations toggle without changing inputs on a small screen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 760 })
  await page.goto('/#/lab/SIM-PH12-04/explore')
  const help = page.getByRole('button', { name: 'About Angle (°)' })
  await help.click()
  const open = page.locator('.parameter-tip:popover-open')
  await expect(open).toContainText('horizontal speed')
  const box = await open.boundingBox()
  expect(box!.x + box!.width).toBeLessThanOrEqual(360)
  await page.keyboard.press('Escape')
  await expect(open).toHaveCount(0)
  await page.getByRole('button', { name: 'About Initial height (m)' }).press('Enter')
  await expect(open).toContainText('ground')
  await page.locator('input#height').click()
  await expect(open).toHaveCount(0)
  await expect(page.locator('input#height')).toHaveValue('0')
  await page.goto('/#/lab/SIM-CH-15/explore')
  await page.getByRole('button', { name: 'About Hold constant' }).click()
  await expect(open).toContainText('fixed')
})
test('favorites survive reload, recent labs last one session, paths link to guides', async ({
  page,
}) => {
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.goto('/')
  await click('Favorite Free Fall')
  await page.reload()
  await click('Favorites')
  await expect(page.locator('.lab-tile')).toHaveCount(1)
  await page.locator('.lab-tile').click()
  await expect(page.locator('.display')).toBeVisible()
  await page.getByRole('link', { name: 'Simulation library' }).click()
  await click('Learning paths')
  await expect(page.locator('.path-card')).toHaveCount(18)
  await page.locator('.path-card').first().click()
  await page.locator('.path-guide a').first().click()
  await expect(page.locator('.guide .instruction')).toBeVisible()
  await page.getByRole('link', { name: 'Simulation library' }).click()
  await click('Recently visited')
  await expect(page.locator('.lab-tile')).toHaveCount(2)
  await expect(page.locator('.lab-tile').first()).toContainText('Planar Vectors')
  page.once('dialog', (d) => d.accept())
  await click('End session')
  await click('Recently visited')
  await expect(page.getByText('No visits yet')).toBeVisible()
  await click('Favorites')
  await click('Favorite Free Fall')
  await expect(page.getByText('No favorites yet')).toBeVisible()
})
test('notes, numeric changes and a standalone report follow the selected trials', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH-03/explore')
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.getByLabel('Trial note').fill('Start <script>alert(1)</script>')
  for (const n of [5, 10, 18]) {
    await page.locator('.field input[type=number]').first().fill(String(n))
    await click('Record observation')
  }
  await click('Compare trials')
  await page.getByLabel('First trial').click()
  await page.getByRole('option', { name: 'Trial 1', exact: true }).click()
  await expect(page.locator('.comparison')).toContainText('Change +13')
  await page
    .getByRole('textbox', { name: 'Conclusion', exact: true })
    .fill('Higher releases took longer.')
  const download = page.waitForEvent('download')
  await click('Download report')
  const file = await download
  const html = await readFile(await file.path(), 'utf8')
  expect(html).toContain('Lab report · Mukera Labs')
  expect(html).toContain('Trial 1 → Trial 3')
  expect(html).toContain('Higher releases took longer.')
  expect(html).toContain('&lt;script&gt;')
  expect(html).not.toContain('<script>')
  await page.getByRole('link', { name: 'Experiment' }).click()
  await expect(page.getByRole('textbox', { name: 'Conclusion', exact: true })).toHaveValue(
    'Higher releases took longer.',
  )
})
