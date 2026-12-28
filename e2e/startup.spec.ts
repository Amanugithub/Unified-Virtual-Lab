import { test, expect } from '@playwright/test'

test('startup art stays visible until session restoration completes', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('uvl.signedIn', '1')
    localStorage.setItem('mukera.theme', 'dark')
  })
  let release!: () => void
  const ready = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/account', async (route) => {
    await ready
    await route.fulfill({ status: 401, json: { message: 'Session expired' } })
  })
  const account = page.waitForRequest('**/api/account')
  await page.goto('/')
  await account
  const art = page.locator('#lab-start')
  await expect(art).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
  await expect(art.locator('.startup-brand img:last-child')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(art.locator('#load-left')).toHaveCSS('animation-name', 'none')
  release()
  await expect(page.locator('.library-heading')).toBeVisible()
  await expect(art).toBeHidden()
  await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})
test('startup art fits a phone before JavaScript starts', async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 568 },
  })
  await page.goto('/')
  await expect(page.locator('#lab-start svg')).toBeInViewport({ ratio: 1 })
  await page.close()
})
