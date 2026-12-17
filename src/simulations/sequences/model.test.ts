import { it, expect } from 'vitest'
import { sequence } from './model'
const p = { kind: 0, first: 2, step: 3, n: 6 }
it('ACT-18 accumulates terms from index one', () => {
  expect(sequence(p)).toMatchObject({ term: 17, sum: 57 })
  expect(sequence({ ...p, n: 10, first: 5200, step: 320 }).term).toBe(8080)
  expect(() => sequence({ ...p, n: 0 })).toThrow()
})
it('tests the geometric limit separately from the partial sum', () => {
  const geo = { ...p, kind: 1, step: -0.5 }
  expect(sequence(geo)).toMatchObject({ sum: 1.3125, limit: 4 / 3 })
  for (const step of [1, -1, 1.1]) expect(sequence({ ...geo, step }).limit).toBeNull()
  expect(sequence({ ...geo, first: 0, step: 2 }).limit).toBe(0)
})
