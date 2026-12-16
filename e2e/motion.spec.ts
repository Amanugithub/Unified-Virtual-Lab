import { test, expect } from '@playwright/test'

test('the featured drop lands and can be replayed from the keyboard', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const ball = page.locator('.ball')
  await ball.evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((animation) => animation.finished))
  })
  await expect(ball).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 169)')
  const replay = page.getByRole('button', { name: 'Replay free fall preview' })
  await replay.press('Enter')
  await expect(replay).toBeFocused()
  await expect.poll(() => ball.evaluate((el) => el.getAnimations()[0]?.playState)).toBe('running')
})

test('reduced motion preserves recording feedback without decorative animation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.ball')).toBeAttached()
  await expect(page.locator('.replay')).toBeHidden()
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  await page.getByText('Open lab').click()
  const record = page.getByRole('button', { name: 'Record observation', exact: true })
  await record.press('Enter')
  await record.press('Enter')
  await expect(page.getByText('Recorded · 2')).toBeVisible()
  await expect(record).toBeFocused()
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  await expect(page.locator('.receipt')).toHaveCount(0)
})
