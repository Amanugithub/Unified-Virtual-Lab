import { test, expect, type Page } from '@playwright/test'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function drag(page: Page, name: string, dx: number, dy: number) {
  const handle = page.locator('[data-handle="' + name + '"]')
  await handle.scrollIntoViewIfNeeded()
  const box = (await handle.boundingBox())!
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx, y + dy, { steps: 6 })
  await page.mouse.up()
}
test('dragging apparatus edits actual fields and never creates evidence', async ({ page }) => {
  test.setTimeout(60000)
  const cases: [string, string, string, number, number][] = [
    ['PH-06', 'Ramp tilt', 'angle', 0, -55],
    ['PH12-25', 'Wind secondary', 'secondary', 0, 40],
    ['CH12-04', 'Weak acid amount', 'acid', 0, -32],
    ['M-18', 'Line anchor', 'ax', 34, 0],
    ['M12-09', 'Evaluation point', 'x', 38, 0],
    ['PH-05', 'Turn particle', 'phase', 0, -38],
    ['PH-09', 'Move block', 'travel', 36, 0],
    ['M-08', 'Cut angle', 'tilt', -20, -52],
    ['M12-17', 'Inspect strip', 'strip', 95, 0],
    ['M-17', 'A', 'ax', 35, 0],
    ['M-01', 'Shift', 'h', -55, 0],
    ['M-10', 'Value 1', 'v0', 0, -39],
    ['CH-15', 'Volume', 'volume', 0, -27],
    ['CH-04', 'Initial level', 'from', 0, -55],
    ['PH-13', 'Water mass', 'water', 0, -20],
    ['CH12-11', 'Current', 'current', 45, 0],
    ['M12-15', 'Start', 'a', 48, 0],
    ['PH12-12', 'Open arm', 'level', 0, 20],
    ['M-19', 'Anchor', 'x', 40, 0],
    ['M-14', 'Column 1', 'a', 38, 0],
    ['M-15', 'Intercept 1', 'b', 0, -32],
    ['PH-06', 'Push', 'push', 45, 0],
    ['PH-18', 'Voltage', 'voltage', 65, 0],
    ['PH12-14', 'Output piston', 'stroke', 0, -25],
    ['PH12-08', 'Elapsed phase', 'phase', 50, 0],
    ['CH-02', 'Mean mass', 'share', 55, 0],
    ['CH12-07', 'Added volume', 'added', 0, 31],
    ['PH12-04', 'Velocity', 'speed', -30, 0],
  ]
  for (const [id, handle, field, dx, dy] of cases) {
    await page.goto('/#/lab/SIM-' + id + '/experiment')
    await expect(page.locator('nav a.active')).toHaveAttribute(
      'href',
      '#/lab/SIM-' + id + '/experiment',
    )
    if (id === 'PH12-04') await page.getByText('Aim by dragging the velocity tip').click()
    const input = page.locator('#' + field)
    const before = await input.inputValue()
    await drag(page, handle, dx, dy)
    await expect(input, id).not.toHaveValue(before)
    await expect(page.locator('.earned')).toHaveCount(0)
    await expect(page.locator('.metrics')).not.toContainText(/NaN|Infinity/)
  }
})
test('pin readings, change the circuit, reuse across modes and reset on reload', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH-18/explore')
  await button(page, 'Pin readings').click()
  await button(page, 'Wire in parallel').click()
  await expect(page.locator('.diffs')).toContainText('Total current (A) 2 → 9')
  await page.getByRole('link', { name: 'Experiment', exact: true }).click()
  await button(page, 'Reuse setup').click()
  await expect(page.locator('.diffs')).toBeEmpty()
  await expect(page.locator('.earned')).toHaveCount(0)
  await page.reload()
  await expect(button(page, 'Pin readings')).toBeVisible()
})
test('design a custom event, rescore a batch and take the complement', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-13/experiment')
  await button(page, 'Run batch').click()
  await button(page, 'Choose winning outcomes').click()
  await page.locator('.lab-challenge summary').first().click()
  await button(page, 'None').click()
  await page.locator('.outcomes button').nth(0).click()
  await page.locator('.outcomes button').nth(1).click()
  await expect(page.locator('.lab-challenge')).toContainText('Solved')
  const hits = page.locator('.metrics dd').last()
  await expect(hits).toHaveText('29')
  await button(page, 'Complement').click()
  await expect(hits).toHaveText('71')
  await button(page, 'Record observation').click()
  await expect(page.locator('.earned')).toHaveCount(0)
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('3 · 4 · 5 · 6')
})
test('apply a pinned reading with keyboard and jump to a clock position', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH12-02/explore')
  await page.locator('.plot-surface').press('Home')
  await page.locator('.plot-surface').press('Enter')
  await button(page, 'Set pH').click()
  await expect(page.locator('#h')).toHaveValue('1')
  await page.goto('/#/lab/SIM-PH-03/explore')
  await page.locator('.plot-surface').first().press('End')
  await page.locator('.plot-surface').first().press('Enter')
  await button(page, 'Jump to time').click()
  await expect(page.locator('.metrics dd').first()).toHaveText('2')
})
test.describe('Small screen instruments', () => {
  test.use({ viewport: { width: 360, height: 800 }, hasTouch: true })
  test('3D chamber and tank rotate and preserve measurements', async ({ page }) => {
    for (const id of ['CH-15', 'PH12-17']) {
      await page.goto('/#/lab/SIM-' + id + '/explore')
      await page.locator('.volume-view summary').tap()
      const values = await page.locator('.metrics').innerText()
      const face = page.locator('.volume-view polygon').first()
      const before = await face.getAttribute('points')
      await page.getByRole('slider', { name: 'Rotate', exact: true }).press('ArrowRight')
      await expect(face).not.toHaveAttribute('points', before!)
      expect(await page.locator('.metrics').innerText()).toBe(values)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        360,
      )
    }
  })
  test('a single drop past equivalence solves the independent challenge', async ({ page }) => {
    await page.goto('/#/lab/SIM-CH12-07/explore')
    await page.locator('.lab-challenge summary').first().tap()
    await button(page, 'Equal moles').tap()
    await expect(page.locator('.metrics dd').first()).toHaveText('7')
    await button(page, 'Add 0.05 mL').tap()
    await expect(page.locator('.lab-challenge')).toContainText('Solved')
    await expect(page.locator('.metrics')).toContainText('Pink')
  })
})
test('orbital playback advances the same phase used by the instrument', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-08/explore')
  await button(page, 'Play orbit').click()
  const input = page.locator('#phase')
  await expect(input).not.toHaveValue('0')
  await button(page, 'Pause orbit').click()
  await button(page, 'Farthest').click()
  await expect(input).toHaveValue('180')
  await expect(page.locator('.metrics dd').nth(1)).toHaveText('1.5')
})
test('a swipe moves the manometer past equilibrium without scrolling', async ({
  browser,
  browserName,
  baseURL,
}) => {
  test.skip(browserName !== 'chromium', 'Continuous touch injection uses Chromium devtools.')
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  try {
    await page.goto(baseURL + '/#/lab/SIM-PH12-12/explore')
    const handle = page.locator('[data-handle="Open arm"]')
    await handle.scrollIntoViewIfNeeded()
    const box = (await handle.boundingBox())!
    const session = await page.context().newCDPSession(page)
    const scroll = await page.evaluate(() => window.scrollY)
    for (let i = 0; i <= 6; i++)
      await session.send('Input.dispatchTouchEvent', {
        type: i ? 'touchMove' : 'touchStart',
        touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 + i * 8 }],
      })
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(page.locator('#level')).toHaveValue(/^-/)
    expect(await page.evaluate(() => window.scrollY)).toBe(scroll)
  } finally {
    await page.close()
  }
})

test('dragging from air engages depth testing and crossed fields balance the beam', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH12-17/explore')
  await drag(page, 'Immersion depth', 0, 75)
  await expect(page.locator('#immersion')).toBeVisible()
  await page.goto('/#/lab/SIM-CH-01/explore')
  await button(page, 'Explore cathode rays').click()
  await button(page, 'Cross the fields').click()
  await expect(
    page.locator('.metrics dt[aria-label="Screen displacement (mm)"] + dd'),
  ).toHaveAttribute('aria-label', '0')
  await drag(page, 'Electron screen spot', 0, 32)
  await expect(page.locator('#electric')).not.toHaveValue('500')
  await button(page, 'Back to scattering').click()
  await expect(page.locator('#impact')).toBeVisible()
})

test('the input stays draggable at an excluded root and the pH scale edits concentration', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-M-05/explore')
  for (const name of ['Test common root', 'Test denominator root']) {
    await button(page, name).click()
    const point = page.locator('[data-handle="Evaluation point"]')
    await expect(point).toContainText('×')
    await drag(page, 'Evaluation point', 45, 0)
    await expect(point).not.toContainText('×')
  }
  await page.goto('/#/lab/SIM-CH12-02/explore')
  const concentration = page.locator('#h')
  const initial = Number(await concentration.inputValue())
  await drag(page, 'Solution pH', 60, 0)
  await expect.poll(async () => Number(await concentration.inputValue())).toBeLessThan(initial)
})

test('hydraulic press links force, displacement and car lift playback', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-14/explore')
  const bench = page.locator('.press-bench')
  await button(page, 'Wide output').click()
  await expect(bench.locator('b')).toHaveText(['100 N', '100 kPa', '400 N', '4 cm', '×4', '1 cm'])
  await button(page, 'Car lift · Example 3.8').click()
  const lift = bench.getByRole('progressbar')
  await expect(lift).toHaveAttribute('value', '10')
  await button(page, 'Rewind').click()
  await expect(lift).toHaveAttribute('value', '0')
  await button(page, 'Play stroke').click()
  await expect(lift).not.toHaveAttribute('value', '0')
  await button(page, 'Pause stroke').click()
  await page.setViewportSize({ width: 320, height: 780 })
  expect(await bench.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0)
  await button(page, 'Equal pistons').click()
  await drag(page, 'Input piston', 0, 70)
  await expect(page.locator('#stroke')).toHaveValue('10')
})

test('phone diagrams enlarge locally and a cart drag scrubs the incoming motion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/#/lab/SIM-PH-11/explore')
  await button(page, 'Enlarge diagram').click()
  const drawing = page.locator('.diagram-scroll')
  expect(await drawing.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await drag(page, 'Green cart time', 60, 0)
  const time = Number(await page.locator('#time').inputValue())
  expect(time).toBeGreaterThan(-0.8)
  expect(time).toBeLessThan(0)
  await button(page, 'Fit diagram').click()
  await button(page, 'After contact').click()
  await drag(page, 'Purple cart time', 36, 0)
  expect(Number(await page.locator('#time').inputValue())).toBeGreaterThan(0)
})

test('selecting a coefficient updates the counting problem and its parents', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-12/explore')
  await button(page, 'Row 4, choose 2, coefficient 6').press('Enter')
  await expect(page.locator('#n')).toHaveValue('4')
  await expect(page.locator('#r')).toHaveValue('2')
  await expect(page.locator('.parent-term')).toHaveText(['3', '3'])
})

test('conductivity practice separates solids and the water control from the meter', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-09/explore')
  await button(page, 'Swap polarity').click()
  await expect(page.getByText(/Left cathode/)).toBeVisible()
  const readings = await page.locator('.metrics').innerText()
  await page.getByText('Experiment 2.1 · Classify eight samples').click()
  for (const [i, answer] of [
    'Metallic conductor',
    'Strong electrolyte',
    'Water control',
    'Weak electrolyte',
    'Metallic conductor',
    'Non-electrolyte solute',
    'Strong electrolyte',
    'Metallic conductor',
  ].entries()) {
    if (i) await button(page, 'Next sample').click()
    await button(page, 'Classify as ' + answer).click()
  }
  await expect(page.getByText('8 of 8 classified correctly')).toBeVisible()
  expect(await page.locator('.metrics').innerText()).toBe(readings)
})

test('a hand-picked sample shows bias without replacing the generated draw', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.goto('/#/lab/SIM-M12-21/explore')
  const readings = page.locator('.metrics')
  await expect(readings).toBeVisible()
  const before = await readings.innerText()
  await expect(page.locator('.plot-axis-title').first()).toHaveText(
    'Mean error rounded to nearest point',
  )
  await button(page, 'Choose my own sample').click()
  await button(page, 'A row 1, column 1, score 40').click()
  await button(page, 'B row 7, column 1, score 65').click()
  await expect(page.getByText(/Your sample · 2 scores · A 1 · B 1 · mean 52.5/)).toBeVisible()
  await button(page, 'Show generated sample').click()
  expect(await readings.innerText()).toBe(before)
})
