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

test('featured scene and path markers stay round as the banners resize', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  for (const width of [1440, 1024, 921, 920, 650, 360]) {
    await page.setViewportSize({ width, height: 800 })
    const ball = page.locator('.feature-scene .ball')
    await expect(ball).toBeInViewport({ ratio: 1 })
    const markers = page.locator('.path-flight circle:visible')
    await expect(markers).toHaveCount(width > 920 ? 5 : 0)
    for (const circle of [ball, ...(await markers.all())]) {
      const box = await circle.boundingBox()
      expect(box).not.toBeNull()
      expect(Math.abs(box!.width - box!.height)).toBeLessThan(0.1)
    }
  }
})

test('action feedback survives navigation, replays and respects reduced motion', async ({
  browser,
}) => {
  const page = await browser.newPage({ hasTouch: true, reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.evaluate(() => {
    new MutationObserver((records) => {
      for (const record of records)
        for (const node of Array.from(record.addedNodes)) {
          if (node instanceof Element && node.matches('.action-pulse')) {
            if (node.parentElement?.matches('.account-link')) {
              const style = getComputedStyle(node)
              document.body.dataset.accountPulse = JSON.stringify({
                radius: style.borderRadius,
                position: style.position,
                opacity: Number(style.opacity),
              })
            }
            document.body.dataset.pulses = String(Number(document.body.dataset.pulses ?? 0) + 1)
          }
        }
    }).observe(document.body, { childList: true, subtree: true })
  })
  await page.getByRole('link', { name: 'Sign in' }).tap()
  const body = page.locator('body')
  await expect(body).toHaveAttribute('data-pulses', '1')
  const feedback = JSON.parse((await body.getAttribute('data-account-pulse'))!)
  expect(feedback.radius).toBe('24px')
  expect(feedback.position).toBe('absolute')
  expect(feedback.opacity).toBeLessThanOrEqual(0.15)
  const submit = page.getByRole('button', { name: 'Sign in', exact: true })
  await submit.click()
  await submit.press('Enter')
  await expect(body).toHaveAttribute('data-pulses', '3')
  await expect(page.locator('.action-pulse')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await submit.click()
  await expect(body).toHaveAttribute('data-pulses', '3')
  await page.close()
})
