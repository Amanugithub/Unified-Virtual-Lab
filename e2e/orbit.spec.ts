import { test, expect } from '@playwright/test'

test('Orbit tracks the pointer, responds to focus and reacts to a failed login', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#/student')
  const orbit = page.locator('.auth-art .orbit-art')
  const face = orbit.locator('.orbit-face')
  await expect(orbit).toHaveAttribute('data-mood', 'idle')
  await page.mouse.move(10, 300)
  await expect(face).toHaveAttribute('style', /translate\(-/)
  const left = await face.getAttribute('style')
  await page.mouse.move(1100, 300)
  await expect(face).not.toHaveAttribute('style', left!)
  const username = page.getByLabel('Username', { exact: true })
  await username.fill('sample')
  await expect(orbit).toHaveAttribute('data-mood', 'curious')
  await username.press('Tab')
  await expect(orbit).toHaveAttribute('data-mood', 'closed')
  const password = page.getByLabel('Password', { exact: true })
  await password.fill('test-password')
  let finish!: () => void
  const pending = new Promise<void>((resolve) => {
    finish = resolve
  })
  await page.route('**/api/auth/login', async (route) => {
    await pending
    await route.fulfill({ status: 401, json: { message: 'Please try again.' } })
  })
  await password.press('Enter')
  await expect(orbit).toHaveAttribute('data-mood', 'thinking')
  finish()
  await expect(orbit).toHaveAttribute('data-mood', 'surprised')
  await expect(page.getByRole('alert')).toHaveText('Please try again.')
  await password.press('Backspace')
  await expect(orbit).toHaveAttribute('data-mood', 'closed')
})

test('touch and reduced motion keep Orbit expressive without tracking', async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: 'reduce',
    viewport: { width: 360, height: 800 },
  })
  await page.goto('/#/student')
  await page.getByRole('button', { name: 'Forgot password?' }).tap()
  const orbit = page.locator('.auth-art .orbit-art')
  await page.getByLabel('Recovery code', { exact: true }).tap()
  await expect(orbit).toHaveAttribute('data-mood', 'closed')
  await page.getByLabel('Username', { exact: true }).tap()
  await expect(orbit).toHaveAttribute('data-mood', 'curious')
  await expect(orbit.locator('.orbit-face')).toHaveCSS('transform', 'none')
  expect(await orbit.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0)
  await page.close()
})

test('a fast sweep makes Orbit dizzy, then tracking resumes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#/student')
  const orbit = page.locator('.auth-art .orbit-art')
  await expect(orbit).toHaveAttribute('data-mood', 'idle')
  const sweep = () =>
    page.evaluate(() => {
      for (const x of [20, 340, 660, 980, 1200])
        document.dispatchEvent(
          new PointerEvent('pointermove', { clientX: x, clientY: 300, pointerType: 'mouse' }),
        )
    })
  await sweep()
  await expect(orbit).toHaveAttribute('data-mood', 'dizzy')
  await expect(orbit.locator('.orbit-spirals')).toHaveCSS('opacity', '1')
  await page.locator('html').dispatchEvent('pointerleave')
  await expect(orbit).toHaveAttribute('data-mood', 'dizzy')
  await page.mouse.move(500, 250)
  await expect(orbit).toHaveAttribute('data-mood', 'idle')
  await expect(orbit.locator('.orbit-face')).toHaveAttribute('style', /translate/)
  await sweep()
  await expect(orbit).toHaveAttribute('data-mood', 'idle')
  await page.reload()
  await expect(orbit).toBeVisible()
  await sweep()
  await expect(orbit).toHaveAttribute('data-mood', 'dizzy')
  await page.getByLabel('Password', { exact: true }).focus()
  await expect(orbit).toHaveAttribute('data-mood', 'closed')
  await expect(orbit.locator('.orbit-spirals')).toHaveCSS('opacity', '0')
  await page.getByLabel('Password', { exact: true }).blur()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await sweep()
  await expect(orbit).toHaveAttribute('data-mood', 'idle')
})

test('students can greet Orbit with touch or keyboard without changing progress', async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: 'reduce',
    viewport: { width: 320, height: 760 },
  })
  await page.goto('/#/discoveries')
  const greet = page.getByRole('button', { name: 'Say hi to Orbit' })
  const face = greet.locator('.orbit-art')
  await greet.tap()
  await expect(face).toHaveAttribute('data-mood', 'winking')
  await expect(page.locator('.progress-planet [role="status"]')).toHaveText('Orbit winks back.')
  for (const mood of ['starstruck', 'puzzled', 'inspired', 'affectionate']) {
    await greet.press('Enter')
    await expect(face).toHaveAttribute('data-mood', mood)
    expect(await face.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0)
  }
  await expect(face).toHaveAttribute('data-mood', 'curious')
  await expect(page.locator('.progress-kicker')).toContainText('0 of 120 discoveries')
  await page.close()
})
