import { test, expect } from '@playwright/test'
for (const [id, presets] of [
  ['17', ['A then B', 'B then A']],
  [
    '01',
    [
      'Floor left',
      'Floor right',
      'Removable hole left',
      'Removable hole right',
      'Reciprocal left',
      'Reciprocal right',
    ],
  ],
  ['10', ['Original data', 'Move 20 to 19']],
  ['26', ['Limit 4', 'Limit 7']],
  ['13', ['Die · seed 42', 'Die · seed 73']],
] as const) {
  test(
    'SIM-M-' + id + ' validates edits and completes a distinct guided comparison',
    async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 800 })
      await page.goto('/#/lab/SIM-M-' + id + '/explore')
      const button = (name: string) => page.getByRole('button', { name, exact: true })
      const record = button('Record observation')
      const field = page.getByRole('spinbutton').first()
      const initial = await field.inputValue()
      await field.fill('')
      await expect(record).toBeDisabled()
      await button('Reset').click()
      await expect(field).toHaveValue(initial)
      await page.getByRole('link', { name: 'Experiment' }).click()
      await expect(page.locator('.guide .instruction')).toBeVisible()
      const rows = page.getByRole('table', { name: 'Trial readings' }).locator('tbody tr')
      for (const [i, preset] of presets.entries()) {
        await button(preset).press('Enter')
        if (id === '17') {
          await page.locator('#diagram').click()
          await page
            .getByRole('option', { name: i ? 'Components' : 'Parallelogram', exact: true })
            .click()
        }
        if (id === '13') {
          await expect(record).toBeDisabled()
          await button('Run batch').press('Enter')
          if (!i) {
            const series = await page
              .locator('.math-view details')
              .filter({ hasText: 'Ordered outcomes' })
              .textContent()
            await record.press('Enter')
            await expect(page.locator('.earned')).toHaveCount(0)
            await button('Repeat batch').press('Enter')
            await expect(
              page.locator('.math-view details').filter({ hasText: 'Ordered outcomes' }),
            ).toHaveText(series!)
          }
        }
        await record.press('Enter')
        if (!i) {
          await record.press('Enter')
          await expect(page.locator('.earned')).toHaveCount(1)
          await button('Next step').press('Enter')
          if (id === '01' || id === '13') await button('Next step').press('Enter')
          await expect(button('I’ve answered the question')).toBeDisabled()
        }
      }
      await expect(rows).toHaveCount(presets.length + (id === '13' ? 2 : 1))
      const snapshot = await rows.first().innerText()
      await button('I’ve answered the question').press('Enter')
      await expect(page.getByText('Completed', { exact: true })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        360,
      )
      await button('Restart guide').press('Enter')
      await expect(page.locator('.earned')).toHaveCount(0)
      await button('Reset').press('Enter')
      await page.getByRole('link', { name: 'Explore' }).press('Enter')
      expect(await rows.first().innerText()).toBe(snapshot)
    },
  )
}
