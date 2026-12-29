import { test, expect } from '@playwright/test'

for (const [width, height] of [
  [360, 800],
  [683, 384],
]) {
  test.describe('Observation comparison at ' + width + ' CSS pixels', () => {
    test.use({ viewport: { width, height }, hasTouch: width === 360, reducedMotion: 'reduce' })
    test('edits and compares readings across all 105 investigations', async ({ page }) => {
      test.setTimeout(90000)
      await page.goto('/')
      const routes = await page
        .locator('.catalogue a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))
      expect(routes).toHaveLength(105)
      for (const href of routes) {
        await test.step(href, async () => {
          await page.goto('/' + href)
          await expect(page.locator('nav a.active')).toHaveAttribute('href', href)
          const button = (name: string) => page.getByRole('button', { name, exact: true })
          const activate = async (name: string) =>
            width === 360 ? button(name).tap() : button(name).press('Enter')
          const capture = async () => {
            if (href.includes('SIM-M-13/') || href.includes('SIM-PH-22/'))
              await activate('Run batch')
            await activate('Record observation')
          }
          await capture()
          if (href.includes('SIM-CH-09/')) {
            await activate('Water model')
          } else if (href.includes('SIM-M-09/')) {
            await page.locator('#a').click()
            await page.getByRole('option', { name: '1 · On', exact: true }).click()
          } else {
            const slider = page.locator('.field input[type=range]').first()
            const value = Number(await slider.inputValue())
            await slider.press(
              value >= Number(await slider.getAttribute('max')) ? 'ArrowLeft' : 'ArrowRight',
            )
          }
          await capture()
          await activate('Compare trials')
          const comparison = page.getByRole('table', { name: 'Side by side readings' })
          await expect(comparison).toBeVisible()
          const only = page.getByRole('checkbox', { name: 'Differences only' })
          if (width === 360) await only.tap()
          else await only.press('Space')
          await expect(comparison.locator('tbody tr').first()).toBeVisible()
          await expect(comparison.locator('tbody tr:not(.different)')).toHaveCount(0)
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width)
          expect(
            await comparison.evaluate((el) => el.getBoundingClientRect().right),
          ).toBeLessThanOrEqual(width)
          await activate('All trials')
          await expect(
            page.getByRole('table', { name: 'Trial readings' }).locator('tbody tr'),
          ).toHaveCount(2)
        })
      }
    })
  })
}

test('keyboard comparison handles repeated values, trial selection and clearing', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH-03/explore')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const record = button('Record observation')
  await record.press('Enter')
  await record.press('Enter')
  await button('Compare trials').press('Enter')
  await expect(page.getByText('All displayed values match')).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('First trial')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('Second trial')).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await expect(page.getByRole('checkbox', { name: 'Differences only' })).toBeChecked()
  await button('4.9 m drop').press('Enter')
  await record.press('Enter')
  await page.getByLabel('Second trial').click()
  await page.getByRole('option', { name: 'Trial 3', exact: true }).click()
  const comparison = page.getByRole('table', { name: 'Side by side readings' })
  await expect(comparison).toContainText('4.9')
  await expect(comparison).not.toContainText('Gravity')
  page.once('dialog', (d) => d.accept())
  await button('Clear table').press('Enter')
  await expect(page.getByRole('heading', { name: 'Observations (0)' })).toBeFocused()
  await expect(comparison).toHaveCount(0)
})
