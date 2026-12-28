import { test, expect } from '@playwright/test'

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
    await expect(page.locator('.header-actions .help svg')).toBeVisible()
    await page.getByRole('button', { name: 'Record observation' }).click()
    await expect(page.locator('.receipt .subject-mark.' + subject)).toBeVisible()
    expect(await page.locator('header').evaluate((el) => el.scrollWidth <= innerWidth)).toBe(true)
  }
})
