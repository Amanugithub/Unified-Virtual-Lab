import { expect, test } from '@playwright/test'

test('all math plots can zoom, pan, fit and expand without changing readings', async ({ page }) => {
  test.setTimeout(90000)
  for (const lab of [
    'M-17',
    'M-01',
    'M-10',
    'M-26',
    'M-13',
    'M12-15',
    'M12-01',
    'M-19',
    'M-14',
    'M-15',
  ]) {
    await page.goto('/#/lab/SIM-' + lab + '/explore')
    await expect(page.locator('nav a.active')).toHaveAttribute(
      'href',
      '#/lab/SIM-' + lab + '/explore',
    )
    const graph = page.locator('.graph-frame')
    const button = (name: string) => graph.getByRole('button', { name, exact: true })
    const metrics = page.locator('.display .metrics')
    const before = await metrics.innerText()
    const plane = graph.locator('.plot-surface > svg')
    const ticks = () => plane.locator('text').allTextContents()
    await expect(plane).toBeVisible()
    const original = await ticks()
    await button('Zoom in').click()
    expect(await ticks(), lab).not.toEqual(original)
    await button('Pan graph').click()
    await graph.locator('.plot-surface').press('ArrowRight')
    await expect(graph.locator('.probe')).toContainText('pan')
    await button('Fit').click()
    expect(await ticks(), lab).toEqual(original)
    await button('Expand graph').click()
    await expect(graph).toHaveClass(/wide/)
    await button('Collapse graph').click()
    expect(await metrics.innerText(), lab).toEqual(before)
  }
})
test('scrub a construction, resume, and inspect the finished triangle', async ({ page }) => {
  await page.goto('/#/lab/SIM-M-19/explore')
  const graph = page.locator('.graph-frame')
  const button = (name: string) => graph.getByRole('button', { name, exact: true })
  const image = graph.locator('polygon').last()
  const destination = await image.getAttribute('points')
  await button('Show move').click()
  await button('Pause').click()
  const slider = graph.getByRole('slider')
  await slider.press('Home')
  expect(await image.getAttribute('points')).toEqual(
    await graph.locator('polygon').first().getAttribute('points'),
  )
  await slider.press('End')
  await expect(image).toHaveAttribute('points', destination!)
  await button('Replay').click()
  await button('Stop animation').click()
  await expect(image).toHaveAttribute('points', destination!)
})
test('a finite science chart stays interactive after zoom and a pointer pan', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-12/explore')
  const graph = page.locator('.graph-frame')
  const button = (name: string) => graph.getByRole('button', { name, exact: true })
  await button('Zoom in').click()
  await button('Pan graph').click()
  const line = graph.locator('polyline').first()
  const original = await line.getAttribute('points')
  const surface = graph.locator('.plot-surface')
  await surface.scrollIntoViewIfNeeded()
  const rect = (await surface.boundingBox())!
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2)
  await page.mouse.down()
  await page.mouse.move(rect.x + rect.width * 0.75, rect.y + rect.height / 2, { steps: 4 })
  await page.mouse.up()
  await expect(line).not.toHaveAttribute('points', original!)
  await button('Fit').click()
  await button('Trace').click()
  await button('Pause').click()
  await expect(graph.locator('.probe')).toContainText('Gauge pressure')
  await expect(page.locator('#level')).toHaveValue('0.55')
})
test('narrow titration view allows zoom, expanded playback and a pinned reading', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/#/lab/SIM-CH12-07/explore')
  const graph = page.locator('.graph-frame')
  const button = (name: string) => graph.getByRole('button', { name, exact: true })
  await button('Expand graph').click()
  await button('Zoom in').click()
  await button('Trace').click()
  await button('Pause').click()
  await graph.getByRole('slider').press('Home')
  await expect(graph.locator('.probe')).toContainText('8.33333')
  await button('Stop animation').click()
  await graph.locator('.plot-surface').press('Enter')
  await expect(button('Dispense to volume')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
})
test('ball height probe seeks the flight and still handles a vertical launch', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-04/explore')
  const graphic = page.getByRole('button', { name: 'Height graph' })
  await graphic.click()
  const graph = page.locator('.graph-frame')
  await graph.locator('.plot-surface').press('Enter')
  await expect(graph.locator('.probe')).toContainText('Height 20 m')
  await graph.getByRole('button', { name: 'Jump to time' }).click()
  await expect(page.getByLabel('Elapsed time in seconds')).toHaveValue('2')
  await page.locator('#angle').fill('90')
  await graph.locator('.plot-surface').press('End')
  await expect(graph.locator('.probe')).toContainText('Distance 0 m')
  await graphic.click()
  await expect(page.locator('.ball-field .plot-surface')).toBeVisible()
})
