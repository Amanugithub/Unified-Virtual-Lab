import { test, expect } from '@playwright/test'

test('signed step can cross zero from the keyboard without recording an invalid slope', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-M12-06/explore')
  const h = page.getByRole('spinbutton', { name: 'Signed step h' })
  await h.fill('-0.01')
  const slider = page.getByRole('slider', { name: 'Signed step h slider' })
  await slider.press('ArrowRight')
  await expect(page.getByRole('button', { name: 'Record observation' })).toBeDisabled()
  await slider.press('ArrowRight')
  await expect(h).toHaveValue('0.01', { timeout: 1200 })
  await expect(page.getByRole('button', { name: 'Record observation' })).toBeEnabled()
})
test('guided comparison counts matching results only and names what is still needed', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-02/explore')
  const record = page.getByRole('button', { name: 'Record observation' })
  await record.click()
  await page.getByRole('link', { name: 'Experiment' }).click()
  const progress = page.getByRole('region', { name: 'Required observations' })
  await expect(progress).toContainText('0 of 2', { timeout: 1200 })
  await record.click()
  await record.click()
  await expect(progress).toContainText('1 of 2')
  await expect(progress).toContainText('7.000')
  await expect(progress).toContainText('Neutral 37 °C')
  await page.getByRole('button', { name: 'Neutral 37 °C' }).click()
  await record.click()
  await expect(progress).toContainText('2 of 2')
  await expect(progress).toContainText('6.801')
  await page.getByRole('button', { name: 'Restart guide' }).click()
  await expect(progress).toContainText('0 of 2')
  await expect(page.locator('tbody tr')).toHaveCount(4)
})

test('time slider follows the model step and analysis restarts independently of the table', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-PH-03/experiment')
  const time = page.getByRole('slider', { name: 'Elapsed time in seconds' })
  await time.press('ArrowRight')
  await expect(page.locator('output')).toHaveText('0.100 s')
  for (const label of ['4.9 m drop', '19.6 m drop']) {
    await page.getByRole('button', { name: label }).click()
    await time.press('End')
    await page.getByRole('button', { name: 'Record observation' }).click()
  }
  await expect(page.getByText(/Estimated g/)).toBeVisible()
  await page.getByRole('button', { name: 'Restart guide' }).click()
  await expect(page.getByText(/Estimated g/)).toHaveCount(0)
  await expect(page.locator('tbody tr')).toHaveCount(2)
})

test('temperature changes the neutral point even at a fixed hydronium concentration', async ({
  page,
}) => {
  await page.goto('/#/lab/SIM-CH12-02/explore')
  await page.getByRole('combobox', { name: 'Temperature (°C)' }).click()
  await page.getByRole('option', { name: '37', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'pH 7.000' })).toBeVisible()
  await expect(page.getByText('Basic', { exact: true }).first()).toBeVisible()
  await expect(page.getByText('pH 6.801', { exact: true })).toBeVisible()
})

for (const [id, field] of [
  ['SIM-CH12-02', 'H₃O⁺ (mol/L)'],
  ['SIM-PH-03', 'Release height (m)'],
]) {
  test(
    id + ' keeps 50 recorded inputs in order through playback, reset and navigation',
    async ({ page }) => {
      await page.goto('/#/lab/' + id + '/explore')
      const values = Array.from({ length: 50 }, (_, i) =>
        String(((i + 1) / 1000) * (id === 'SIM-PH-03' ? 1000 : 1)),
      )
      const input = page.getByRole('spinbutton', { name: field })
      for (const value of values) {
        await input.fill(value)
        await page.getByRole('button', { name: 'Record observation' }).click()
      }
      if (id === 'SIM-PH-03') {
        await page.getByRole('button', { name: 'Play' }).click()
        await expect(page.locator('output')).not.toHaveText('0.000 s')
      }
      const cells = page.locator('tbody tr td')
      const original = await cells.allTextContents()
      await page.getByRole('button', { name: 'Reset' }).click()
      for (let i = 0; i < 10; i++)
        await page.getByRole('link', { name: i % 2 ? 'Explore' : 'Experiment' }).click()
      await page.getByRole('link', { name: 'Simulation library' }).click()
      await page.locator('li a[href="#/lab/' + id + '/explore"]').click()
      await expect(page.locator('tbody tr')).toHaveCount(50)
      expect(await cells.allTextContents()).toEqual(original)
      const col = id === 'SIM-PH-03' ? 3 : 4
      expect(await page.locator('tbody td:nth-child(' + col + ')').allTextContents()).toEqual(
        values,
      )
    },
  )
}
