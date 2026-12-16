import { it, expect } from 'vitest'
import { gas } from './model'
const p = { volume: 0.024942, temperature: 300, mode: 0 }
it('matches the textbook isotherm and isobar', () => {
  expect(gas(p).pressure).toBeCloseTo(100, 10)
  expect(gas({ ...p, volume: 0.012471 }).pressure).toBeCloseTo(200, 10)
  const hot = gas({ ...p, mode: 1, temperature: 600 })
  expect(hot.pressure).toBeCloseTo(100, 10)
  expect(hot.actual).toBeCloseTo(0.049884, 12)
})
it('rejects nonpositive states', () => {
  expect(() => gas({ ...p, volume: 0 })).toThrow()
  expect(() => gas({ ...p, temperature: -1 })).toThrow()
})
