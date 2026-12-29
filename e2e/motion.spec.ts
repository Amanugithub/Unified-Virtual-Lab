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

test('featured labs rotate across visits and stay selected during a lab visit', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto('/')
  const card = page.getByRole('region', { name: 'Featured lab' })
  const next = card.getByRole('button', { name: 'Next featured lab' })
  const open = card.getByRole('link', { name: 'Open lab' })
  const ids = [
    'SIM-PH-03',
    'SIM-CH12-02',
    'SIM-M-17',
    'SIM-PH12-08',
    'SIM-CH-20',
    'SIM-M-08',
    'SIM-PH12-17',
    'SIM-CH-04',
    'SIM-M-24',
    'SIM-PH-05',
    'SIM-CH-14',
    'SIM-M-14',
    'SIM-PH12-04',
    'SIM-CH12-07',
    'SIM-M-16',
    'SIM-PH12-21',
    'SIM-CH12-24',
    'SIM-M-13',
  ]
  for (const id of ids) {
    await expect(open).toHaveAttribute('href', '#/lab/' + id + '/explore')
    if (id !== ids[0]) await expect(card.locator('.banner-art svg > *').first()).toBeAttached()
    expect(await card.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
    const box = (await open.boundingBox())!
    expect(box.x + box.width).toBeLessThan(
      (await card.locator('.feature-controls').boundingBox())!.x,
    )
    await next.press('Enter')
  }
  await expect(card.locator('h2')).toHaveText('Free Fall')
  await page.reload()
  await expect(card.locator('h2')).toHaveText('pH & Indicators')
  await open.click()
  await page.getByRole('link', { name: 'Simulation library' }).click()
  await expect(card.locator('h2')).toHaveText('pH & Indicators')
  await card.getByRole('button', { name: 'Previous featured lab' }).click()
  await expect(card.locator('h2')).toHaveText('Free Fall')
})

test('the featured planet stays round throughout its elliptical path', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => localStorage.setItem('uvl.lastFeature', 'SIM-M-17'))
  await page.goto('/')
  const planet = page.locator('.planet-sweep circle')
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.getByRole('button', { name: 'Replay planetary orbits preview' }).click()
    const samples = await planet.evaluate(async (node) => {
      const animations = node.closest('svg')!.getAnimations({ subtree: true })
      for (const animation of animations) animation.pause()
      const positions = []
      for (const time of [0, 950, 1900, 2850, 3800]) {
        for (const animation of animations) animation.currentTime = time
        await new Promise(requestAnimationFrame)
        const { a, b, c, d, e } = (node as SVGCircleElement).getScreenCTM()!
        // A round silhouette requires perpendicular axes of equal length, even when tilted.
        positions.push({
          x: e,
          ratio: Math.hypot(a, b) / Math.hypot(c, d),
          shear: (a * c + b * d) / (a * a + b * b),
        })
      }
      return positions
    })
    for (const sample of samples) {
      expect(sample.ratio).toBeCloseTo(1, 4)
      expect(sample.shear).toBeCloseTo(0, 4)
    }
    expect(samples[4].x - samples[0].x).toBeGreaterThan(50)
  }
})

test('the buoy bobs without distortion and the wheel keeps its cabins upright', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => localStorage.setItem('uvl.lastFeature', 'SIM-M-08'))
  await page.goto('/')
  for (const selector of ['.buoy-bob', '.gondola']) {
    const item = page.locator(selector).first()
    const positions = await item.evaluate(async (node) => {
      const animations = node.closest('svg')!.getAnimations({ subtree: true })
      for (const animation of animations) animation.pause()
      const frames = []
      for (const time of [0, 850, 1700, 2600, 3400]) {
        for (const animation of animations) animation.currentTime = time
        await new Promise(requestAnimationFrame)
        const { a, b, c, d, f } = (node as SVGGraphicsElement).getScreenCTM()!
        frames.push({ a, b, c, d, f })
      }
      return frames
    })
    for (const { a, b, c, d } of positions) {
      expect(a).toBeGreaterThan(0)
      expect(a).toBeCloseTo(d, 4)
      expect(b).toBeCloseTo(0, 4)
      expect(c).toBeCloseTo(0, 4)
    }
    expect(Math.abs(positions[0].f - positions[4].f)).toBeGreaterThan(5)
    if (selector === '.buoy-bob')
      for (let i = 0; i < 3; i++)
        await page.getByRole('button', { name: 'Next featured lab' }).click()
  }
})

test('new featured scenes replay and leave room for navigation on a phone', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 320, height: 740 })
  await page.addInitScript(() => localStorage.setItem('uvl.lastFeature', 'SIM-M-14'))
  await page.goto('/')
  const card = page.getByRole('region', { name: 'Featured lab' })
  for (const scene of [
    'launch-rise',
    'burette-drop',
    'quarter-turn',
    'needle-align',
    'foam-lift',
    'dice-roll',
  ]) {
    const part = card.locator('.' + scene).first()
    await expect(part).toBeAttached()
    await card.getByRole('button', { name: /Replay/ }).click()
    await expect.poll(() => part.evaluate((el) => el.getAnimations()[0]?.playState)).toBe('running')
    const link = await card.getByRole('link').boundingBox()
    const nav = await card.locator('.feature-controls').boundingBox()
    expect(link!.x + link!.width).toBeLessThan(nav!.x)
    await card.getByRole('button', { name: 'Next featured lab' }).click()
  }
})
