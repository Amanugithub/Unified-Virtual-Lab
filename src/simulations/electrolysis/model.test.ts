import { it, expect } from 'vitest'
import { deposit } from './model'
it('ACT-15 converts one millimole of electrons to Ag or Cu', () => {
  const input = { metal: 0, current: 1, seconds: 96.5 }
  expect(deposit(input).mass).toBeCloseTo(0.108, 12)
  expect(deposit({ ...input, metal: 1 }).mass).toBeCloseTo(0.03175, 12)
  expect(deposit({ ...input, current: 2, seconds: 48.25 })).toEqual(deposit(input))
  expect(deposit({ ...input, current: 2 }).mass).toBeCloseTo(0.216, 12)
})
it('requires nonnegative charge inputs and supported ions', () => {
  const input = { metal: 1, current: 1, seconds: 100 }
  expect(deposit({ ...input, current: 0 }).mass).toBe(0)
  expect(deposit({ ...input, seconds: 0 }).mass).toBe(0)
  for (const bad of [{ seconds: -1 }, { current: NaN }, { metal: 2 }])
    expect(() => deposit({ ...input, ...bad })).toThrow()
})
