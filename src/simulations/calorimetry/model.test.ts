import { it, expect } from 'vitest'
import { infer, mix } from './model'
const p = { sample: 0.05, water: 0.4, hot: 200, cold: 20, material: 0 }
it('balances the textbook mixture and lowers the result with more water', () => {
  const r = mix(p)
  expect(r.final).toBeCloseTo(22.4, 10)
  expect(r.heat).toBeCloseTo(4018.56, 8)
  expect(r.capacity).toBeCloseTo(452.54, 2)
  expect(mix({ ...p, water: 0.8 }).final).toBeLessThan(r.final)
})
it('conserves energy in reverse and handles equal temperatures', () => {
  const r = mix({ ...p, hot: 10, material: 2 })
  expect(r.heat).toBeCloseTo(-0.05 * 900 * (r.final - 10), 9)
  expect(mix({ ...p, hot: 20 })).toEqual({ heat: 0, capacity: null, final: 20 })
  expect(() => infer(0, 0.4, 200, 20, 22.4)).toThrow()
  expect(() => mix({ ...p, water: 0 })).toThrow()
})

it.each([20 + 1e-13, 20 - 1e-13])(
  'preserves signed exchange at %d °C even when the final reading rounds to 20',
  (hot) => {
    const r = mix({ ...p, hot, material: 1 })
    const expected = (hot - 20) / (1 / (0.05 * 390) + 1 / (0.4 * 4186))
    expect(r.heat / expected).toBeCloseTo(1, 12)
    expect(r.capacity).toBeCloseTo(390, 10)
  },
)
