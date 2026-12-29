import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { catalogue } from '../src/simulations/catalogue'

test.use({ viewport: { width: 360, height: 800 }, reducedMotion: 'reduce' })
const cases: [string, string, number, number][] = [
  ['Left anchor', 'left', 0, -36],
  ['Move magnet', 'mx', -42, 0],
  ['Wire probe', 'radius', 30, 0],
  ['Insulation', 'thickness', 40, 0],
  ['Joint stop', 'clearance', 38, 0],
  ['Near target', 'distance', 39, 0],
  ['Slide lattice', 'shear', 20, 0],
  ['mol/L', 'c', 33, 0],
  ['Right plate', 'gap', 45, 0],
  ['Water', 'water', 41, 0],
  ['Pressure piston', 'external', 0, -27],
  ['Dose', 'dose', 39, 0],
  ['External point', 'x', 32, 0],
  ['Price', 'price', 25, 0],
  ['Production plan', 'x', 36, 0],
]
const electronics: typeof cases = [
  ['Gap (mm)', 'gap', 32, 0],
  ['Series Ω', 'ohms', 38, 0],
  ['Filter µF', 'cap', 46, 0],
  ['Bias µA', 'bias', 32, 0],
  ['Load A', 'amps', 38, 0],
]
const mechanics: typeof cases = [
  ['Angle °', 'angle', 40, 0],
  ['Radius m', 'radius', -34, 0],
  ['Altitude', 'height', 36, 0],
  ['kg/m³', 'density', 36, 0],
  ['Heat K', 'temp', 34, 0],
]
const molecular: typeof cases = [
  ['Nucleus Z', 'z', 35, 0],
  ['Extra p', 'mix', 65, 0],
  ['Move molecule', 'distance', 30, 0],
  ['Transfer %', 'progress', 31, 0],
  ['Charge C', 'charge', 34, 0],
]
const environment: typeof cases = [
  ['Links', 'links', 36, 0],
  ['Pull', 'load', -35, 0],
  ['Cover %', 'cover', 40, 0],
  ['IR %', 'absorption', -40, 0],
  ['Step', 'time', 38, 0],
]
const applied: typeof cases = [
  ['Hours', 'hours', 36, 0],
  ['Events', 'events', 35, 0],
  ['Layers', 'layers', 35, 0],
  ['Pay', 'gross', 36, 0],
  ['Yield %', 'yieldPct', -42, 0],
]
const industrial: typeof cases = [
  ['Litres', 'volume', 35, 0],
  ['mol e⁻', 'charge', 35, 0],
  ['NH₃ %', 'ammonia', -33, 0],
  ['Salt mol', 'salt', 36, 0],
  ['Batch kg', 'feed', 35, 0],
]
for (const [name, offset, rows] of [
  ['workshops', 75, cases],
  ['electronics', 90, electronics],
  ['mechanics', 95, mechanics],
  ['molecular', 100, molecular],
  ['environment', 105, environment],
  ['applied', 110, applied],
  ['industrial', 115, industrial],
] as const) {
  test(name + ' support direct edits and mobile comparisons', async ({ page }) => {
    test.setTimeout(120000)
    for (const [index, [handle, key, dx, dy]] of rows.entries()) {
      const lab = catalogue[index + offset]
      await test.step(lab.title, async () => {
        const href = '#/lab/' + lab.id + '/explore'
        await page.goto('/' + href)
        await expect(page.locator('nav a.active')).toHaveAttribute('href', href)
        const field = page.locator('#' + key)
        const initial = await field.inputValue()
        const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
        await click('Record observation')
        const el = page.locator('[data-handle="' + handle + '"]')
        await el.scrollIntoViewIfNeeded()
        const box = (await el.boundingBox())!
        const x = box.x + box.width / 2,
          y = box.y + box.height / 2
        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x + dx, y + dy, { steps: 6 })
        await page.mouse.up()
        await expect(field, lab.title).not.toHaveValue(initial)
        expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('')
        await click('Record observation')
        await click('Compare trials')
        await expect(page.locator('.comparison')).toBeVisible()
        await expect(page.locator('.katex-error')).toHaveCount(0)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          360,
        )
      })
    }
  })
}
test('hidden range, alkaline equation and freight solution use real observations', async ({
  page,
}) => {
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.goto('/#/lab/SIM-PH12-01/explore')
  await click('Hide targets')
  await page.locator('#estimate').fill('14.3')
  await expect(page.locator('.metrics')).toContainText('Within 0.1 m')
  await click('Show targets')
  await expect(page.locator('#distance')).toHaveValue('14.3')
  await page.goto('/#/lab/SIM-CH12-08/explore')
  await page.locator('button#kind').click()
  await page.getByRole('option', { name: 'Alkaline permanganate' }).click()
  for (const [k, v] of Object.entries({ oxidant: 2, sulfite: 3, hydroxide: 2 }))
    await page.locator('#' + k).fill(String(v))
  await expect(page.locator('.metrics')).toContainText('Balanced')
  await expect(page.locator('.katex-error')).toHaveCount(0)
  await page.goto('/#/lab/SIM-M12-24/explore')
  await click('Route shipments')
  await click('Lower bound')
  await expect(page.locator('.metrics')).toContainText('260')
  await click('Record observation')
  const download = page.waitForEvent('download')
  await click('Download report')
  const report = await readFile(await (await download).path(), 'utf8')
  expect(report).toContain('260')
  expect(report).toContain('North to East')
})
