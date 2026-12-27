import { test, expect } from '@playwright/test'

test('guests earn trial badges, inspect evidence, filter and clear their session', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/#/lab/SIM-CH12-02/explore')
  const record = page.getByRole('button', { name: 'Record observation' })
  await record.click()
  await expect(page.locator('.earned-pop')).toContainText('First discovery')
  await page.getByRole('button', { name: 'Neutral 37 °C' }).click()
  await record.click()
  await expect(page.locator('.earned-pop')).toContainText('Spot the difference')
  await page.getByText('View my discoveries').click()
  await expect(page.locator('.discovery-print')).toHaveCount(1)
  await page.getByText('Trial 2 readings').click()
  await expect(page.locator('.print-copy dl')).toContainText('6.801')
  await page.getByRole('button', { name: /Physics/ }).click()
  await expect(page.locator('.discovery-print')).toHaveCount(0)
  await page.getByRole('button', { name: /Chemistry/ }).click()
  await page.getByRole('searchbox').fill('absent')
  await expect(page.getByText('No discoveries match your search.')).toBeVisible()
  await page.getByRole('button', { name: /Badges/ }).click()
  await expect(page.locator('.award-card[data-earned=true]')).toHaveCount(2)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  page.once('dialog', (d) => d.accept())
  await page.getByRole('button', { name: 'End session' }).click()
  await page.getByRole('link', { name: 'My discoveries' }).click()
  await expect(page.getByText('Collect your first discovery')).toBeVisible()
  await expect(page.locator('.discovery-print')).toHaveCount(0)
})

test('account progress uses verified checks, filters shared labs and respects reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => localStorage.setItem('uvl.signedIn', '1'))
  await page.route('**/api/account', (route) =>
    route.fulfill({ json: { id: 'demo', name: 'Hana', username: 'hana', grade: 12 } }),
  )
  await page.route('**/api/library', (route) => route.fulfill({ json: [] }))
  await page.route('**/api/learning/summary', (route) =>
    route.fulfill({
      json: {
        mastery: [
          { lab: 'SIM-CH12-02', score: 2, reason: 'Both checks passed' },
          { lab: 'SIM-PH-03', score: 1, reason: 'Finish the second check' },
        ],
        passed: 3,
        attempts: 4,
        mastered: 1,
        recent: [],
        achievements: [],
        recommendations: [],
        streak: 3,
      },
    }),
  )
  await page.goto('/#/student')
  await expect(page.locator('.progress-banner h2')).toContainText('Hana')
  const checkOrbit = async () => {
    const art = page.locator('.progress-planet .orbit-art')
    for (const width of [320, 520, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      const box = (await art.boundingBox())!
      expect(box.width).toBeGreaterThanOrEqual(width === 1280 ? 220 : 100)
      expect(box.height / box.width).toBeCloseTo(310 / 400, 2)
      const heading = (await page.locator('.progress-banner h2').boundingBox())!
      expect(heading.x + heading.width).toBeLessThanOrEqual(box.x)
    }
  }
  await checkOrbit()
  await page.getByRole('link', { name: 'My discoveries', exact: true }).click()
  await expect(page.locator('.progress-banner')).toContainText('One more check to master Free Fall')
  await checkOrbit()
  await expect(page.locator('.subject-emblem.tone-C')).toContainText('Explorer')
  await expect(page.locator('.discovery-print')).toHaveCount(1)
  await page.getByRole('button', { name: /Badges/ }).click()
  await expect(page.locator('.award-card[data-earned=true]')).toHaveCount(3)
  expect(
    await page.locator('.award-grid').evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
})

test('a failed summary keeps recorded discoveries visible and allows retry', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('uvl.signedIn', '1'))
  await page.route('**/api/account', (route) =>
    route.fulfill({ json: { id: 'test', name: 'Sam', username: 'sam', grade: 11 } }),
  )
  await page.route('**/api/library', (route) =>
    route.fulfill({
      json: [
        {
          kind: 'lab',
          key: 'SIM-PH-03',
          lab: 'SIM-PH-03',
          data: { rows: [{ cells: { Height: '5' }, note: 'Measured a drop' }] },
        },
      ],
    }),
  )
  let available = false
  await page.route('**/api/learning/summary', (route) =>
    available
      ? route.fulfill({ json: { mastery: [], passed: 0, attempts: 0, mastered: 0, streak: 0 } })
      : route.fulfill({ status: 503, json: { message: 'Unavailable' } }),
  )
  await page.goto('/#/discoveries')
  await expect(page.getByText('Measured a drop')).toBeVisible()
  await expect(page.getByRole('alert')).toContainText('Unavailable')
  available = true
  await page.getByRole('button', { name: 'Retry checks' }).click()
  await expect(page.getByText('Subject mastery')).toBeVisible()
  await expect(page.getByText('Measured a drop')).toBeVisible()
})
