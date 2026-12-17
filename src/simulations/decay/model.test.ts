import { it, expect } from 'vitest'
import { decay, run } from './model'
const p = { initial: 800, half: 10, seconds: 30, seed: 42 }
it('ACT-20 separates the exponential expectation and positive activity from a seeded sample', () => {
  expect(decay(p, 30).expected).toBe(100)
  expect(decay(p, 30).activity).toBeCloseTo(6.9314718056, 9)
  expect(decay(p, 0).expected).toBe(800)
  expect(() => decay({ ...p, half: 0 }, 1)).toThrow()
  const samples = run(p)
  expect(run(p)).toEqual(samples)
  expect(samples[0]).toBe(800)
  expect(
    samples.every((v, i) => Number.isInteger(v) && v >= 0 && (!i || v <= samples[i - 1])),
  ).toBe(true)
  expect(run({ ...p, seconds: 10 })).toEqual(samples.slice(0, 11))
})
