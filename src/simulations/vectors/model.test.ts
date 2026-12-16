import { it, expect } from 'vitest'
import { addition, magnitude } from './model'
it('preserves the endpoint and Euclidean length in both orders', () => {
  for (const order of [0, 1]) {
    const r = addition({ ax: 2, ay: 5, bx: 7, by: 3, order })
    expect(r.first).toEqual(order ? [7, 3] : [2, 5])
    expect(r.sum).toEqual([9, 8])
    expect(r.length).toBeCloseTo(Math.sqrt(145), 10)
    expect(r.direction).toBeCloseTo(41.63353934, 7)
  }
})
it('distinguishes a cancelled displacement from east', () => {
  expect(addition({ ax: 2, ay: 5, bx: -2, by: -5, order: 0 })).toMatchObject({
    length: 0,
    direction: null,
  })
  expect(magnitude([0, -2]).direction).toBe(270)
  expect(magnitude([2, 0]).direction).toBe(0)
})
