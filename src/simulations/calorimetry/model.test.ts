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
