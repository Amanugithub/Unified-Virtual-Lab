import { test, expect, type Page } from '@playwright/test'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })

test('gallery and compact views preserve a single link per lab across grouping modes', async ({
  page,
}) => {
  await page.goto('/')
  const links = page.locator('.catalogue a')
  await expect(links).toHaveCount(90)
  expect(
    new Set(
      await links
        .locator('svg:first-child > path:nth-of-type(3)')
        .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('d'))),
    ).size,
  ).toBe(90)
  await links.nth(8).hover()
  await expect(links.nth(8).locator('animateMotion')).toHaveCount(1)
  const dot = links.nth(8).locator('.traveller')
  const pos = () => dot.evaluate((el) => (el as SVGGraphicsElement).getCTM()!.e)
  const start = await pos()
  await expect.poll(pos).not.toBe(start)
  await page.setViewportSize({ width: 360, height: 800 })
  await button(page, 'Compact list').click()
  for (const name of ['By activity', 'By subject', 'By grade', 'A–Z']) {
    await button(page, name).click()
    expect(
      new Set(await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')))).size,
    ).toBe(90)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
  }
  await expect(links.first()).toContainText('Applied Linear Programming')
  await links.first().click()
  await page.getByRole('link', { name: 'Simulation library' }).click()
  await expect(button(page, 'Compact list')).toHaveAttribute('aria-pressed', 'true')
})
test('incremental trials, compound scoring and sampling without replacement', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-13/explore')
  const click = (name: string) => button(page, name).click()
  await click('+1 trial')
  await expect(page.locator('#count')).toHaveValue('1')
  await click('+10 trials')
  await expect(page.locator('#count')).toHaveValue('11')
  await click('Choose winning outcomes')
  await click('Edit B · 0')
  for (const i of [1, 3, 5]) await page.locator('.outcomes button').nth(i).click()
  await click('A or B')
  await expect(page.locator('.metrics dd').first()).toHaveAttribute('aria-label', /^4\/6/)
  await click('A and B')
  await expect(page.locator('.metrics dd').first()).toHaveAttribute('aria-label', /^2\/6/)
  await click('Play outcomes')
  await click('Pause outcomes')
  await click('Record observation')
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('A and B')
  await click('Without replacement')
  await expect(page.locator('.metrics dd').first()).toHaveAttribute('aria-label', /^6\/20/)
  await click('With replacement')
  await expect(page.locator('.metrics dd').first()).toHaveAttribute('aria-label', /^9\/25/)
})
test('matrix editor handles rectangular products, row steps and map transfer', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-14/explore')
  const click = (name: string) => button(page, name).click()
  await click('Open matrix workbench')
  await page.getByLabel('A row 1 column 1').fill('-2')
  await click('Map current A')
  await expect(page.locator('#a')).toHaveValue('-2')
  await click('Open matrix workbench')
  await click('Rectangular product')
  await expect(page.locator('.metrics dd').last()).toContainText('[4, 7] [13, 16]')
  await click('Transpose')
  await click('Multiply')
  await expect(page.getByLabel('B row 3 column 2')).toHaveValue('1')
  await click('Swap factors')
  await expect(page.locator('.metrics dd').last()).toContainText('[2, 4, 6]')
  await click('Three unknowns')
  await expect(page.locator('.metrics dd').last()).toContainText('[1] [2] [3]')
  await page.getByText('Compare with row reduction').click()
  await expect(page.locator('.matrix-answer details .katex').nth(1)).toBeVisible()
  await click('Reduce to inverse')
  await click('Add multiple')
  await click('Row operations')
  await expect(page.locator('.metrics dd').last()).toContainText('[-2, -2, 1, -1]')
  await click('Undo row')
  await expect(page.locator('.metrics dd').last()).toContainText('[1, 2, 1, 0]')
  await page.getByLabel('A row 1 column 1').fill('')
  await expect(button(page, 'Record observation')).toBeDisabled()
  await page.getByLabel('A row 1 column 1').fill('2')
  await click('Record observation')
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('Row operations')
})
test('phone fits all workbench examples, a full deck and textbook controls', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  const click = (name: string) => button(page, name).click()
  for (const [lab, actions] of [
    [
      'M-14',
      [
        'Open matrix workbench',
        'Explore cofactors',
        'Inverse',
        'Three unknowns',
        'Reduce to inverse',
      ],
    ],
    ['M-13', ['Cards', 'Choose winning outcomes']],
    ['PH-06', ['Wood on wood', 'Balance sliding friction']],
    ['CH-02', ['Swap fractions']],
    ['M-10', ['All equal']],
  ] as const) {
    await page.goto('/#/lab/SIM-' + lab + '/explore')
    for (const name of actions) {
      await click(name)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        name,
      ).toBeLessThanOrEqual(360)
    }
    if (lab === 'PH-06') await expect(page.locator('.metrics')).toContainText('0.3')
    if (lab === 'CH-02') {
      await page.locator('#element').click()
      await page.getByRole('option', { name: 'Lithium' }).click()
      await click('Target 6.94 u')
      await expect(page.locator('.lab-challenge')).toContainText('Solved')
    }
    if (lab === 'M-10') await expect(page.locator('.metrics')).toContainText('Median')
  }
})
test('textbook examples connect a construction to the calculation', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-17/explore')
  await button(page, 'Right angle').click()
  await expect(page.locator('.metrics dd').nth(2)).toHaveAttribute('aria-label', '90°')
  await expect(page.locator('.math-view')).toContainText('perpendicular')
  await page.goto('/#/lab/SIM-M-15/explore')
  await button(page, 'Match slopes').click()
  await page.getByText('Compare augmented matrices').click()
  await expect(page.getByText('No solution', { exact: true })).toBeVisible()
  await button(page, 'Match lines').click()
  await expect(page.getByText('Infinitely many solutions', { exact: true })).toBeVisible()
  await page.goto('/#/lab/SIM-CH-02/explore')
  await page.locator('#element').click()
  await page.getByRole('option', { name: 'Boron' }).click()
  await button(page, 'Target 10.811 u').click()
  await expect(page.locator('#share')).toHaveValue('19.88')
})
