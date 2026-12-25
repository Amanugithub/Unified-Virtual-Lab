import { test, expect, type Page } from '@playwright/test'
import { catalogue } from '../src/simulations/catalogue'

function lab(page: Page) {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  return {
    open: async (id: string) => {
      await page.goto('/#/lab/SIM-' + id + '/explore')
      await expect(page.locator('nav a.active')).toHaveAttribute(
        'href',
        '#/lab/SIM-' + id + '/explore',
      )
      await expect(page.locator('.display .metrics')).toBeVisible()
    },
    click: (name: string) => button(name).click(),
    read: (name: string, value: string) =>
      expect(page.locator('.display .metrics dt[aria-label="' + name + '"] + dd')).toHaveAttribute(
        'aria-label',
        value,
      ),
    record: button('Record observation'),
  }
}
test('probe, elevation and dielectric boundary conditions', async ({ page }) => {
  const { open, click, read, record } = lab(page)
  await open('PH-16')
  await click('Trace equipotential')
  await read('Force (nN)', '9')
  await click('Reverse test charge')
  await read('Field (N/C)', '9')
  await record.click()
  await open('PH12-19')
  await click('Raise outlet')
  await read('Outlet pressure (kPa)', '160.38')
  await open('PH-19')
  await click('Test an isolated plate pair')
  await read('Voltage (V)', '2.5')
  await record.click()
  await click('Repeat connected')
  await read('Voltage (V)', '10')
  await record.click()
  await click('Compare trials')
  await expect(page.locator('.readings')).toContainText('2.5')
})
test('spin exclusion, pairing and lone-pair geometry', async ({ page }) => {
  const { open, click, read, record } = lab(page)
  await open('CH-05')
  await click('2p')
  await click('Add spin up in orbital 0')
  await click('Add spin up in orbital 0')
  await expect(page.locator('.lab-task')).toContainText('Pauli exclusion')
  await click('Add spin down in orbital 0')
  await read('Unpaired', '0')
  await click('Arrange lowest energy')
  await read('Unpaired', '2')
  await record.click()
  await expect(page.getByRole('table', { name: 'Trial readings' })).toContainText('↑ ↑ □')
  await open('CH-09')
  await click('Compare SF₄ sites')
  await read('90° neighbours per lone pair', '2')
  await click('Spin model')
  await click('Top view')
  await expect(page.getByRole('button', { name: 'Spin model' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  await click('Reset camera')
  await click('Move to axis')
  await read('90° neighbours per lone pair', '3')
})
test('exhaustion and dilution in a sealed bottle', async ({ page }) => {
  const { open, click, read, record } = lab(page)
  await open('CH12-32')
  await click('Organic waste')
  await click('Seal a sample')
  await click('Day five')
  await read('BOD₅ (mg/L)', 'Exhausted')
  await click('Quarter sample')
  await read('BOD₅ (mg/L)', '11.3805')
  await record.click()
})
test('comparison choices change the sample and integration rule', async ({ page }) => {
  const { open, read } = lab(page)
  await open('M12-21')
  await page.getByText('Compare all five designs', { exact: true }).click()
  await page.locator('button.design-choice').filter({ hasText: 'Convenience' }).click()
  await read('Group B count', '0')
  await open('M12-17')
  await page.getByText('Compare integration rules', { exact: true }).click()
  const right = page.getByRole('button', { name: /^Right ·/ })
  await right.click()
  await expect(right).toHaveAttribute('aria-pressed', 'true')
})
for (const entry of catalogue
  .slice(30, 90)
  .filter((l) => ![31, 35, 37, 48, 51, 52, 57, 60].includes(Number(l.activity.slice(4))))) {
  test(entry.activity + ' compares two computed readings and loads a setup', async ({ page }) => {
    await lab(page).open(entry.id.slice(4))
    const task = page.locator('.probe-lesson')
    await task.locator('summary').click()
    await task.getByRole('button', { name: 'Stays equal' }).click()
    await expect(task.getByRole('status')).toContainText(/\d → -?\d/)
    await expect(task.locator('.katex-error')).toHaveCount(0)
    await task
      .getByRole('button', { name: /^Load / })
      .last()
      .click()
    await expect(lab(page).record).toBeEnabled()
  })
}
