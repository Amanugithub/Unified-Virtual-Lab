import { it, expect } from 'vitest'
import { integrate } from './model'
const base = { curve: 0, a: 0, b: 2, count: 4, rule: 0 }
it('ACT-16 distinguishes orientation, sign and geometric area', () => {
  for (const curve of [0, 1])
    for (const reversed of [false, true]) {
      const r = integrate({ ...base, curve, ...(reversed ? { a: 2, b: 0 } : {}) })
      expect(r.integral).toBeCloseTo(((curve ? -1 : 1) * (reversed ? -1 : 1) * 8) / 3, 12)
      expect(r.area).toBeCloseTo(8 / 3, 12)
    }
  const crossing = integrate({ ...base, a: -2, curve: 2 })
  expect(crossing.integral).toBeCloseTo(4 / 3, 12)
  expect(crossing.area).toBeCloseTo(4, 12)
  expect(integrate({ ...base, b: 0 })).toMatchObject({ integral: 0, area: 0, sum: 0, boxes: [] })
})
it('uses the chosen sample and quarter-size midpoint error after doubling count', () => {
  expect(integrate(base).sum).toBe(2.625)
  expect(integrate({ ...base, rule: 1 }).sum).toBe(1.75)
  expect(integrate({ ...base, rule: 2 }).sum).toBe(3.75)
  expect(integrate({ ...base, count: 8 }).error).toBeCloseTo(1 / 96, 12)
  expect(integrate({ ...base, a: 2, b: 0 }).sum).toBe(-2.625)
  for (const count of [0, 2.5, 65]) expect(() => integrate({ ...base, count })).toThrow()
})
