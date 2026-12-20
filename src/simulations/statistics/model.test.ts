import { it, expect } from 'vitest'
import { distribution } from './model'
it('groups boundaries exactly once and uses population variance', () => {
  const raw = [16, 12, 8, 18, 5, 9, 24, 20]
  const d = distribution(raw, 10)
  expect(d).toMatchObject({ mean: 14, variance: 37.75, grouped: 13.75 })
  expect(d.bins.map((b) => b.count)).toEqual([3, 3, 2])
  raw[7] = 19
  const moved = distribution(raw, 10)
  expect(moved.bins.map((b) => b.count)).toEqual([3, 4, 1])
  expect(moved.mean).toBe(13.875)
  expect(moved.grouped).toBe(12.5)
})
it('handles zero spread, empty data and invalid widths', () => {
  expect(distribution([5, 5, 5], 5).sd).toBe(0)
  expect(() => distribution([], 10)).toThrow()
  for (const width of [0, -1]) expect(() => distribution([1], width)).toThrow()
})
it('reports the middle pair and preserves all tied modes', () => {
  expect(distribution([5, 2, 1, 5, 1, 4], 2)).toMatchObject({ median: 3, modes: [1, 5] })
  expect(distribution([3, 1, 2], 1)).toMatchObject({ median: 2, modes: [] })
})
