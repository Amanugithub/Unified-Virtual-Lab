import { test, expect } from '@playwright/test'

test('opens the featured workspace, switches modes and returns', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('listitem')).toHaveCount(120)
  await page.getByText('Open lab').press('Enter')
  await expect(page.getByText('Initial conditions')).toBeVisible()
  await page.getByRole('link', { name: 'Experiment' }).click()
  await page.reload()
  await expect(page.getByText('Compare two drops')).toBeVisible()
  await page.getByText('Simulation library').click()
  await page.getByRole('button', { name: 'Help' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await page.goto('/#/lab/unknown/explore')
  await expect(page.getByText('Lab not found')).toBeVisible()
})
test('filters shared topics without overflowing a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  const fits = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
  await expect(page.getByText('Gas Laws')).toBeVisible()
  await fits()
  await page.getByRole('button', { name: 'Chemistry', exact: true }).click()
  await page.getByLabel('Grade', { exact: true }).click()
  await page.getByRole('option', { name: 'Grade 12', exact: true }).click()
  await expect(page.getByRole('listitem')).toHaveCount(27)
  await page.getByRole('searchbox').fill('gas')
  await expect(page.getByText('No matching simulations')).toBeVisible()
  await page.getByText('Clear filters').click()
  await page.getByText('Open lab').click()
  await expect(page.getByText('Initial conditions')).toBeVisible()
  await fits()
})

test('opens all 120 live investigations in Explore and Experiment', async ({ page }) => {
  test.setTimeout(90000)
  await page.goto('/')
  await expect(page.locator('.live-label')).toHaveCount(120)
  const entries = await page
    .getByRole('listitem')
    .getByRole('link')
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!))
  expect(new Set(entries).size).toBe(120)
  for (const href of entries) {
    await page.goto('/' + href)
    await expect(page.getByRole('link', { name: 'Explore' })).toHaveAttribute('href', href)
    await expect(page.locator('.display .metrics')).toBeVisible()
    await page.getByRole('link', { name: 'Experiment' }).click()
    await expect(page.locator('.guide .instruction')).toBeVisible()
    await expect(page.locator('.display .metrics')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Simulation library' })).toBeVisible()
  }
})

if (process.env.CAPTURE_DESIGN === '1') {
  test('renders design review views', async ({ page }) => {
    for (const [name, route, width, height] of [
      ['library', '/', 1366, 900],
      ['mobile', '/', 390, 844],
      ['explore', '/#/lab/SIM-PH-03/explore', 1366, 900],
      ['experiment', '/#/lab/SIM-PH-03/experiment', 1366, 900],
      ['derivatives', '/#/lab/SIM-M12-06/explore', 1366, 900],
      ['indicators', '/#/lab/SIM-CH12-02/explore', 1366, 900],
    ] as const) {
      await page.setViewportSize({ width, height })
      await page.goto(route)
      await page.locator(route === '/' ? 'h1' : '.display').waitFor()
      if (name === 'experiment') await expect(page.getByText('Compare two drops')).toBeVisible()
      if (name === 'derivatives') await expect(page.locator('.math-view')).toBeVisible()
      if (name === 'indicators') await expect(page.locator('.chem-view')).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({
        animations: 'disabled',
        fullPage: route !== '/',
        path: 'docs/design/reference-labs/' + name + '.png',
      })
    }
  })
}
