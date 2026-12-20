import { expect, test, type Page } from '@playwright/test'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
test.beforeEach(async ({ page }) => {
  await page.goto('/#/lab/SIM-M12-06/explore')
  await page.locator('.slope-graph').waitFor()
})
test('curve choices, custom derivatives, domain recovery and guide separation', async ({
  page,
}) => {
  await page.locator('#curve').click()
  await expect(page.getByRole('option')).toHaveCount(12)
  await page.getByRole('option', { name: 'Sine', exact: true }).click()
  const slope = page.locator('.metrics dd').nth(3)
  await expect(slope).toHaveText('0.540302')
  await page.getByText('Enter your own function').click()
  const rule = page.getByLabel('Custom function', { exact: true })
  await rule.fill('x^3 - 4x')
  await expect(slope).toHaveText('-1')
  await button(page, 'Record observation').click()
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('x^3 - 4x')
  await rule.fill('1/(x-1)')
  await expect(button(page, 'Record observation')).toBeDisabled()
  await page.locator('#a').fill('2')
  await expect(button(page, 'Record observation')).toBeEnabled()
  await rule.fill('sin(')
  await expect(button(page, 'Record observation')).toBeDisabled()
  await button(page, 'Clear custom function').click()
  await expect(page.locator('#curve')).toBeVisible()
})
test('drag points, zoom, pan, fit and toggle the normal', async ({ page }) => {
  const svg = page.locator('.plot-surface>svg')
  const ticks = svg.locator('.tick')
  const original = await ticks.textContent()
  await button(page, 'Zoom out').click()
  await expect(ticks).not.toHaveText(original!)
  await button(page, 'Pan graph').click()
  await page.locator('.plot-surface').press('ArrowRight')
  await button(page, 'Fit').click()
  await expect(ticks).toHaveText(original!)
  for (const [name, field, dx] of [
    ['A', 'a', -32],
    ['B', 'h', 25],
  ] as const) {
    const value = page.locator('#' + field)
    const before = await value.inputValue()
    const handle = page.locator('[data-handle="Point ' + name + '"]')
    await handle.scrollIntoViewIfNeeded()
    const box = (await handle.boundingBox())!
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + dx, y, { steps: 4 })
    await page.mouse.up()
    await expect(value).not.toHaveValue(before)
  }
  await button(page, 'Normal').click()
  await expect(button(page, 'Normal')).toHaveAttribute('aria-pressed', 'true')
  await button(page, 'Expand graph').click()
  await expect(button(page, 'Collapse graph')).toBeVisible()
})
test('approach remains on the chosen side and never records a zero step', async ({ page }) => {
  await button(page, 'Reverse step').click()
  await button(page, 'Approach A').click()
  await expect(page.locator('#h')).not.toHaveValue('-0.5')
  await button(page, 'Pause').click()
  await button(page, 'Approach A').click()
  await expect(page.locator('#h')).toHaveValue('-0.0001', { timeout: 7000 })
  await expect(page.locator('.metrics dd').nth(2)).toHaveText('1.9999')
  await expect(page.locator('[data-handle] text')).toHaveText(['A', 'B'])
  await button(page, 'Focus on A and B').click()
  await expect(page.locator('[data-handle]')).toHaveCount(2)
  await expect(page.getByText('No observations yet')).toBeVisible()
})
test('compare both sides at a corner on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 })
  await button(page, 'Corner').click()
  await page.getByText('Compare slopes from both sides').click()
  const last = page.locator('.limit-table tbody tr').last()
  await expect(last.locator('button')).toHaveText(['-1', '1'])
  await last.locator('button').last().click()
  await expect(page.locator('#h')).toHaveValue('0.0001')
  await expect(page.locator('.metrics dd').nth(3)).toHaveText('Undefined')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
})
test('cursor zoom keeps the point under the pointer and exposes line equations', async ({
  page,
}) => {
  const graph = page.locator('.slope-graph .plot-surface > svg')
  const point = page.locator('[data-handle="Point A"]')
  const position = async () =>
    point.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 }
    })
  await point.scrollIntoViewIfNeeded()
  const before = await position()
  const grid = graph.locator('pattern')
  const prior = await grid.getAttribute('width')
  await point.dispatchEvent('wheel', {
    ctrlKey: true,
    deltaY: -125,
    clientX: before.x,
    clientY: before.y,
  })
  await expect(grid).not.toHaveAttribute('width', prior!)
  const after = await position()
  expect(after.x).toBeCloseTo(before.x, 0)
  expect(after.y).toBeCloseTo(before.y, 0)
  await page.getByText('Line equations through A').click()
  const formulas = page.locator('.slope-lines annotation')
  await expect(formulas).toHaveCount(3)
  await expect(formulas.nth(1)).toHaveText(String.raw`y-1=2\left(x-1\right)`)
  await button(page, 'Vertical normal').click()
  await expect(formulas.last()).toHaveText('x=0')
})
test('replay retains a negative approach and leaves the stored trial intact', async ({ page }) => {
  await button(page, 'From left').click()
  await button(page, 'Record observation').click()
  await button(page, 'Approach A').click()
  await button(page, 'Replay approach').click({ timeout: 9000 })
  await button(page, 'Pause').click()
  const value = Number(await page.locator('#h').inputValue())
  expect(value).toBeLessThan(-0.0001)
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('1.9')
})
