import { test, expect, type Page } from '@playwright/test'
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
    fill: (key: string, value: number) => page.locator('input#' + key).fill('' + value),
    record: button('Record observation'),
  }
}
test('rotational acceleration, split rings and timed capacitor discharge', async ({ page }) => {
  const { open, click, read } = lab(page)
  await open('PH12-07')
  await click('Thin hoop')
  await read('Acceleration (rad/s²)', '1')
  await click('Radial push')
  await read('Torque (N·m)', '0')
  await open('PH12-26')
  await click('Drive as motor')
  await click('Half turn')
  await read('Torque (N·m)', '1')
  await click('Test commutator')
  await read('Torque (N·m)', '-1')
  await open('PH-19')
  await click('In series')
  await click('Discharge')
  await read('Current (μA)', '-1')
  await click('One time constant')
  await read('Current (μA)', '-0.367879')
})
test('an unavailable mass blocks recording and bias changes the diode current', async ({
  page,
}) => {
  const { open, click, read, record, fill } = lab(page)
  await open('PH-21')
  await fill('n', 36)
  await expect(record).toBeDisabled()
  await click('Iron-56')
  await read('Mass number', '56')
  await expect(record).toBeEnabled()
  await open('PH12-28')
  await click('Add acceptors')
  await read('Majority', 'Holes')
  await click('Forward bias')
  await expect(page.locator('input#bias')).toHaveValue('0.55')
  await click('Pure silicon')
  await read('Majority', 'Equal')
})
test('Lewis repair, oxygen dynamics and crystal sharing', async ({ page }) => {
  const { open, click, read, record } = lab(page)
  await open('CH-09')
  await click('Water model')
  await click('Remove pair')
  await expect(record).toBeDisabled()
  await click('Add lone pair')
  await read('Shape', 'Bent')
  await open('CH12-32')
  await click('Find minimum')
  await expect(page.locator('input#day')).toHaveValue('13')
  await open('CH-14')
  await click('Rock salt')
  await click('Middle plane')
  await read('Formula units', '4')
  await click('Caesium chloride')
  await read('Formula units', '1')
})
test('zinc capacity and chain growth stop at the available supply', async ({ page }) => {
  const { open, click, read, fill } = lab(page)
  await open('CH12-18')
  await click('Damaged zinc')
  await click('Salt spray')
  await read('Zinc remaining', '0')
  await fill('days', 11)
  await read('Iron attack index', '3')
  await open('CH12-28')
  await click('Try styrene')
  await click('Use full feed')
  await click('Add monomer')
  await read('Monomers left', '0')
  await click('Undo addition')
  await read('Monomers left', '1')
  await expect(page.locator('.katex-error')).toHaveCount(0)
})
test('complex division, representative samples and a zero interest loan', async ({ page }) => {
  const { open, click, read, record } = lab(page)
  await open('M-16')
  await click('Divide by zero')
  await expect(record).toBeDisabled()
  await click('Quarter turn')
  await read('Real output', '-1')
  await open('M12-21')
  await click('Take a census')
  await read('Group B count', '40')
  await read('Single error', '0')
  await open('M12-26')
  await click('Switch to loan')
  await click('No interest')
  await click('Final month')
  await read('Balance (birr)', '0.00')
  await page.getByText('Open monthly schedule').click()
  await expect(page.locator('.study-ledger tbody tr')).toHaveCount(13)
})
test('alternative bases, impossible triangles and revolved power curves on phones', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  const { open, click, read, record, fill } = lab(page)
  await open('M-24')
  await click('Ambiguous case')
  await read('Solutions', '2')
  await click('Other base')
  await click('One tangent solution')
  await read('Solutions', '1')
  await click('No intersection')
  await expect(record).toBeDisabled()
  await open('M12-17')
  await click('Power curves')
  await click('Revolve')
  await fill('first', 3)
  await read('Exact measure', '0')
  await click('Crossing example')
  await click('Lift both curves')
  await expect(page.locator('.orbit-globe')).toBeVisible()
  await expect(page.locator('.katex-error')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
})
