import { test, expect } from '@playwright/test'

test('the precision ruler follows keyboard and numeric edits on a logarithmic scale', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-02/explore')
  const field = page.locator('.field').filter({ has: page.locator('#h') })
  const input = field.getByRole('spinbutton')
  const slider = field.getByRole('slider')
  const position = () =>
    field.locator('.parameter-slider').evaluate((el) => el.style.getPropertyValue('--position'))
  await expect(field.locator('.precision-rail .major')).toHaveCount(15)
  await input.fill('1e-7')
  await expect.poll(position).toBe('50%')
  await slider.press('Home')
  await expect.poll(position).toBe('0%')
  await slider.press('End')
  await expect.poll(position).toBe('100%')
  await expect(input).toHaveValue('1')
  await input.fill('-1')
  await expect(slider).toHaveAttribute('aria-invalid', 'true')
  await expect.poll(position).toBe('100%')
})

test.use({ hasTouch: true, viewport: { width: 375, height: 812 } })
test('the angle rail accepts taps and tracks the pointer on a narrow screen', async ({ page }) => {
  await page.goto('/#/lab/SIM-PH12-04/explore')
  const slider = page.getByRole('slider', { name: 'Angle (°) slider' })
  const ticks = page.locator('.field').filter({ has: slider }).locator('.precision-rail .major')
  await expect(ticks).toHaveCount(10)
  await slider.tap()
  expect(Math.abs(Number(await slider.inputValue()) - 45)).toBeLessThan(1)
  const box = (await slider.boundingBox())!
  expect(box.height).toBeGreaterThanOrEqual(44)
  await page.mouse.move(box.x + box.width / 2, box.y + 22)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width, box.y + 22, { steps: 8 })
  await page.mouse.up()
  await expect(page.locator('#angle')).toHaveValue('90')
})
