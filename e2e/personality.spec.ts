import { test, expect } from '@playwright/test'

test('sound starts muted, supports preview and stops immediately on mute', async ({ page }) => {
  await page.addInitScript(() => {
    const created = AudioContext.prototype.createOscillator
    const close = AudioContext.prototype.close
    const contexts = new Set<AudioContext>()
    let count = 0
    AudioContext.prototype.createOscillator = function () {
      contexts.add(this)
      document.body.dataset.contexts = String(contexts.size)
      document.body.dataset.effects = String(++count)
      return created.call(this)
    }
    AudioContext.prototype.close = function () {
      document.body.dataset.audioClosed = 'yes'
      return close.call(this)
    }
  })
  await page.goto('/')
  const toggle = page.locator('.header-actions .sound-switch')
  const body = page.locator('body')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Chemistry', exact: true }).click()
  await expect(body).not.toHaveAttribute('data-effects', /.+/)
  await toggle.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(body).toHaveAttribute('data-effects', '1')
  await page.getByRole('button', { name: 'Help', exact: true }).click()
  const slider = page.getByRole('slider', { name: 'Effect volume' })
  await slider.press('End')
  await expect(slider).toHaveValue('100')
  await page.getByRole('button', { name: 'Preview Chemistry sound' }).click()
  await expect(body).toHaveAttribute('data-effects', '3')
  await page.keyboard.press('Escape')
  await page.goto('/#/lab/SIM-CH12-02/explore')
  await page.getByRole('button', { name: 'Record observation' }).click()
  await expect(body).toHaveAttribute('data-effects', '5')
  await expect(body).toHaveAttribute('data-contexts', '1')
  await toggle.click()
  await expect(body).toHaveAttribute('data-audio-closed', 'yes')
  await page.getByRole('button', { name: 'Record observation' }).click()
  await expect(body).toHaveAttribute('data-effects', '5')
  await toggle.click()
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(body).not.toHaveAttribute('data-effects', /.+/)
})
test('the subject mark follows the lab through opening and recording', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const [subject, lab, animation] of [
    ['P', 'PH-03', 'momentum'],
    ['C', 'CH12-02', 'rise-in'],
    ['M', 'M12-06', 'plot-in'],
  ]) {
    await page.goto('/#/lab/SIM-' + lab + '/explore')
    await expect(page.locator('.workspace-head .subject-mark.' + subject).first()).toBeVisible()
    await expect(page.locator('.live .display')).toHaveCSS('animation-name', animation)
    await expect(page.locator('.header-actions .sound-switch svg')).toBeVisible()
    await page.getByRole('button', { name: 'Record observation' }).click()
    await expect(page.locator('.receipt .subject-mark.' + subject)).toBeVisible()
    expect(await page.locator('header').evaluate((el) => el.scrollWidth <= innerWidth)).toBe(true)
  }
})
test('missing audio support leaves the controls usable', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'AudioContext', { value: undefined }),
  )
  await page.goto('/')
  await page.getByRole('button', { name: 'Sound effects' }).click()
  await expect(page.locator('.header-actions .sound-switch')).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  await expect(page.locator('.header-actions .sound-error')).toBeVisible()
  await page.getByText('Open lab').click()
  await expect(page.getByRole('button', { name: 'Record observation' })).toBeEnabled()
})
