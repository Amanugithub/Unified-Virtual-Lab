import { test, expect } from '@playwright/test'
test('camera axes rotate with a model but stay fixed in size when zooming', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-03/explore')
  const compass = page.locator('.orbit-globe .axis-compass')
  await expect(compass.locator('text')).toHaveText(['X', 'Y', 'Z'])
  const position = () =>
    compass
      .locator('text')
      .evaluateAll((labels) => labels.map((l) => l.parentElement!.getAttribute('transform')))
  const original = await position()
  await page.getByRole('button', { name: 'Front view', exact: true }).click()
  const front = await position()
  expect(front).not.toEqual(original)
  await page.getByRole('slider', { name: 'Model zoom', exact: true }).press('End')
  expect(await position()).toEqual(front)
  await page.getByRole('button', { name: 'Reset camera', exact: true }).click()
  expect(await position()).toEqual(original)
  await page.goto('/#/lab/SIM-CH-15/explore')
  await page.locator('.volume-view summary').click()
  const axis = page.locator('.volume-view .axis-compass')
  await expect(axis.locator('text')).toHaveText(['X', 'Y', 'Z'])
  const before = await axis.innerHTML()
  await page.locator('.volume-view input').first().press('ArrowRight')
  await expect.poll(() => axis.innerHTML()).not.toBe(before)
})
test('playback resumes from a partial slide and stops on manual input', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH-09/explore')
  const travel = page.locator('input#travel')
  await page.getByRole('button', { name: 'Rewind', exact: true }).click()
  await page.getByRole('button', { name: 'Play Slide', exact: true }).click()
  await expect.poll(async () => Number(await travel.inputValue())).toBeGreaterThan(0)
  await travel.click()
  await travel.fill('35')
  await expect(page.getByRole('button', { name: 'Play Slide', exact: true })).toBeVisible()
  await expect(travel).toHaveValue('35')
})
test('the help surface stays within the viewport and follows the motion preference', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 680 })
  await page.goto('/#/lab/SIM-PH-09/explore')
  const button = page.getByRole('button', { name: 'About Incline (°)', exact: true })
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion })
    await button.click()
    const tip = page.locator('.parameter-tip:popover-open')
    await expect(tip).toHaveAttribute('data-side', /above|below/)
    await expect(tip).toHaveCSS(
      'animation-name',
      reducedMotion === 'reduce' ? 'none' : 'tip-unfold',
    )
    await expect(tip).toBeInViewport({ ratio: 0.98 })
    await page.keyboard.press('Escape')
    await expect(tip).toHaveCount(0)
  }
})

test('dragging across graph ticks and camera labels leaves no text selected', async ({ page }) => {
  for (const [id, selector] of [
    ['M-17', '.plot-surface'],
    ['M12-06', '.slope-graph svg:has(.tick)'],
    ['PH12-03', '.orbit-globe'],
    ['CH-15', '.volume-view svg.plane'],
  ]) {
    await page.goto('/#/lab/SIM-' + id + '/explore')
    if (id === 'CH-15') await page.locator('.volume-view summary').click()
    const scene = page.locator(selector).first()
    if (id === 'M-17')
      await page.getByRole('button', { name: 'Pan graph', exact: true }).first().click()
    const label = scene.locator('text:visible').first()
    await scene.scrollIntoViewIfNeeded()
    const box = (await label.boundingBox())!
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 115, y + 65, { steps: 9 })
    await page.mouse.up()
    expect.soft(await page.evaluate(() => window.getSelection()?.toString()), id).toBe('')
    await expect.soft(label, id).toHaveCSS('user-select', 'none', { timeout: 300 })
  }
})
