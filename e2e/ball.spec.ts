import { test, expect } from '@playwright/test'

test('ACT-09 measures the example at 1.6 s and compares both recorded landings', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH12-04/experiment')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const time = page.getByLabel('Elapsed time in seconds')
  const record = button('Record observation')
  await button('High arc').click()
  for (let i = 0; i < 16; i++) await time.press('ArrowRight')
  await expect(
    page.getByRole('img', { name: /Ball at 24 m horizontally, 19.2 m above ground/ }),
  ).toBeVisible()
  await expect(page.locator('.ball-components')).toContainText('4 m/s')
  await time.blur()
  if (process.env.CAPTURE_DESIGN === '1')
    await page
      .locator('.workspace.live')
      .screenshot({ path: 'docs/design/ball.png', animations: 'disabled' })
  await record.click()
  await expect(page.locator('.earned')).toHaveCount(0)
  await button('Next step').click()
  await time.press('End')
  await expect(page.getByText('Ground contact', { exact: true })).toBeVisible()
  await record.click()
  await record.click()
  await button('Next step').click()
  const finish = button('I’ve answered the question')
  await expect(finish).toBeDisabled()
  await button('Low arc').click()
  await time.press('End')
  await record.click()
  await expect(page.locator('.analysis')).toContainText('Both travelled 60 m')
  await expect(page.locator('.analysis')).toContainText('11.25 m')
  await finish.click()
  await expect(page.getByText('Completed', { exact: true })).toBeVisible()
  await button('Restart guide').click()
  await expect(page.locator('.analysis')).toHaveCount(0)
  await page.getByRole('link', { name: 'Explore' }).click()
  await expect(page.locator('.analysis')).toBeVisible()
  const table = page.getByRole('table', { name: 'Trial readings' })
  const column = (
    await table
      .locator('th')
      .evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute('data-column') ?? node.textContent),
      )
  ).indexOf('Gravity (m/s²)')
  await page.getByLabel('Gravity (m/s²)', { exact: true }).fill('9.8')
  await expect(table.locator('tbody tr').first().locator('td').nth(column)).toHaveText('10')
})

test('ACT-09 pauses, steps, lands and recovers from invalid or grounded starts on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/#/lab/SIM-PH12-04/explore')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('Play').click()
  await button('Pause').click()
  const time = page.getByLabel('Elapsed time in seconds')
  const paused = Number(await time.inputValue())
  await button('Step 0.1 s').click()
  expect(Number(await time.inputValue())).toBeCloseTo(paused + 0.1, 5)
  await button('Resume').click()
  await button('Horizontal from 5 m').click()
  await button('Play').click()
  await expect(button('Replay')).toBeVisible()
  await expect(time).toHaveValue('1')
  await expect(
    page.getByRole('img', { name: /Ball at 25 m horizontally, 0 m above ground/ }),
  ).toBeVisible()
  await page.getByLabel('Initial height (m)', { exact: true }).fill('0')
  await expect(button('Play')).toBeDisabled()
  await page.getByLabel('Initial speed (m/s)', { exact: true }).fill('0')
  await expect(button('Record observation')).toBeDisabled()
  await button('Reset').click()
  await expect(button('Play')).toBeEnabled()
  await expect(time).toHaveValue('0')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
})
