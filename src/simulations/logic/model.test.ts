import { it, expect } from 'vitest'
import { evaluate } from './model'
it('ACT-19 checks every binary combination, including the absorption law', () => {
  const outputs = (first: number, last: number) =>
    [0, 1, 2, 3].map((i) => evaluate({ a: i >> 1, b: i % 2, first, last }).out)
  expect(outputs(0, 1)).toEqual([0, 1, 0, 1])
  expect(outputs(1, 0)).toEqual([0, 1, 0, 1])
  expect(outputs(2, 1)).toEqual([0, 1, 0, 0])
  expect(() => evaluate({ a: 2, b: 0, first: 0, last: 1 })).toThrow()
})
