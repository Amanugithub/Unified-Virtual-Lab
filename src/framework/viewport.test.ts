import { it, expect } from 'vitest'
import { frame, home, navigate, windowRange, ticks } from './viewport'

it('keeps the pointer on its data coordinate as zoom changes', () => {
  const zoomed = navigate(home, 2 / 3, 0.8, 0.25, false)
  expect(zoomed.u + 0.3 * zoomed.size).toBeCloseTo(0.8)
  expect(zoomed.v - 0.25 * zoomed.size).toBeCloseTo(0.25)
  const restored = navigate(zoomed, 1.5, 0.8, 0.25, false)
  expect(restored.u).toBeCloseTo(home.u, 12)
  expect(restored.v).toBeCloseTo(home.v, 12)
  expect(restored.size).toBe(home.size)
})
it('keeps finite data and discrete terms in bounds when panning', () => {
  const view = navigate({ u: -10, v: 10, size: 0.5 }, 1, 0.5, 0.5, true)
  expect(view).toEqual({ u: 0.25, v: 0.75, size: 0.5 })
  expect(windowRange([1, 6], view.u, view.size, true)).toEqual([1, 4])
  expect(windowRange([1, 6], 1, 1 / 64, true)).toEqual([5, 6])
  expect(navigate(view, 10, 0.9, 0.2, true)).toEqual(home)
})
it('fits the origin and all points with space at both edges', () => {
  for (const values of [[0], [-4, 8], [24, 14], [-5, -9]]) {
    const [lo, hi] = frame(values)
    expect(lo).toBeLessThan(Math.min(0, ...values))
    expect(hi).toBeGreaterThan(Math.max(0, ...values))
    expect(ticks(lo, hi, 240).length).toBeGreaterThan(1)
  }
})
