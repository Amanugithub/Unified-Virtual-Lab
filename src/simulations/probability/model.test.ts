import { it, expect } from 'vitest'
import { events, run, summarize } from './model'
it('enumerates ordered outcomes and leaves the initial proportion undefined', () => {
  expect(summarize(0, [])).toMatchObject({ probability: 0.5, observed: null })
  expect(summarize(2, []).probability).toBe(1 / 36)
  expect(summarize(3, []).favorable).toBe(6)
  expect(summarize(4, [1, 2, 2]).running).toEqual([1, 0.5, 1 / 3])
})
it('replays all outcomes, counts and running proportions from a seed', () => {
  const p = { event: 0, count: 100, seed: 42 }
  expect(run(p).slice(0, 10)).toEqual([1, 5, 6, 6, 4, 4, 4, 3, 4, 1])
  events.forEach(({ sides }, event) => {
    const a = run({ ...p, event }),
      b = run({ ...p, event })
    expect(b).toEqual(a)
    expect(a).toHaveLength(100)
    expect(a.every((n) => n >= 1 && n <= sides)).toBe(true)
    expect(summarize(event, a)).toEqual(summarize(event, b))
    expect(summarize(event, a).counts.reduce((s, c) => s + c.count, 0)).toBe(100)
  })
})
