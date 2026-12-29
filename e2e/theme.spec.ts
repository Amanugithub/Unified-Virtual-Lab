import { expect, test } from '@playwright/test'

test('starts light on dark devices and syncs manual choices across tabs and reloads', async ({
  page,
  context,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const mode = page.getByRole('button', { name: 'Dark mode' })
  await expect(mode).toHaveAttribute('aria-pressed', 'false')
  await expect(page).toHaveTitle(/Mukera Labs$/)
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(mode).toHaveAttribute('aria-pressed', 'false')
  expect(await page.evaluate(() => localStorage.getItem('mukera.theme'))).toBeNull()

  const second = await context.newPage()
  await second.goto('/#/student')
  await expect(second.locator('main h1')).toBeVisible()
  await expect(second).toHaveTitle(/Mukera Labs$/)
  await mode.press('Space')
  await expect(second.locator('html')).toHaveAttribute('data-mode', 'dark')
  await page.reload()
  await expect(mode).toHaveAttribute('aria-pressed', 'true')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(mode).toHaveAttribute('aria-pressed', 'true')
  await second.getByRole('button', { name: 'Dark mode' }).click()
  await expect(mode).toHaveAttribute('aria-pressed', 'false')
})

test('a theme change keeps the current experiment intact even when storage is blocked', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError')
      },
    })
  })
  await page.goto('/#/lab/SIM-PH-03/explore')
  const height = page.locator('.field input[type=number]').first()
  await height.fill('18')
  await page.getByRole('button', { name: 'Record observation' }).click()
  const rows = page.locator('tbody tr')
  await expect(rows.first()).toBeVisible()
  const observations = await rows.allTextContents()
  const panel = page.locator('.panel').first()
  const light = await panel.evaluate((node) => getComputedStyle(node).backgroundColor)
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  await expect(panel).not.toHaveCSS('background-color', light)
  await expect(rows).toHaveText(observations)
  await expect(height).toHaveValue('18')
  await page.getByRole('link', { name: 'Mukera Labs' }).click()
  await expect(page.locator('.library-heading')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
})

test('compact header fits with reduced motion and uses the reverse wordmark', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.wordmark img:first-child')).toBeVisible()
  await expect(page.locator('.curious-eyes ellipse').first()).toHaveCSS('animation-name', 'none')
  await page.mouse.move(284, 320)
  expect(
    await page.locator('.curious-eyes').evaluate((el) => el.style.getPropertyValue('--look')),
  ).toBe('')
  await expect(page.getByRole('button', { name: 'Dark mode' })).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await expect(page.locator('.wordmark img:last-child')).toBeVisible()
  expect(await page.locator('.site-header').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(
    320,
  )
})

test('the logo follows the pointer and stops when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const mark = page.locator('.curious-eyes')
  const look = () => mark.evaluate((el) => el.style.getPropertyValue('--look'))
  await expect(mark.locator('ellipse').first()).toHaveCSS('animation-name', 'mukera-blink')
  await page.mouse.move(600, 80)
  await expect.poll(look).toMatch(/^translate\(\d/)
  await page.mouse.move(1, 80)
  await expect.poll(look).toMatch(/^translate\(-/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(look).toBe('')
})
