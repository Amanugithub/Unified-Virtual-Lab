import { expect, it } from 'vitest'
import { combine, events, label, run, sets, size, summarize } from './model'
it('counts ordered coin, card and bag outcomes, with replacement changing the denominator', () => {
  for (const [event, favorable, sides] of [
    [6, 2, 4],
    [7, 4, 8],
    [8, 12, 52],
    [9, 6, 20],
    [10, 9, 25],
  ]) {
    const s = summarize(event, [])
    expect(s.favorable).toBe(favorable)
    expect(s.sides).toBe(sides)
    expect(new Set(s.counts.map((c) => c.name)).size).toBe(sides)
  }
  expect(summarize(9, []).counts.every((c) => new Set(c.name.split(' ')).size === 2)).toBe(true)
  expect(label(1, 25)).toBe('B1 B1')
})
it('scores every compound event on a shared sample and preserves the overlap identity', () => {
  const a = '000111',
    b = '010101'
  expect([0, 1, 2, 3, 4, 5, 6].map((i) => size(combine(a, b, i)))).toEqual([3, 3, 4, 2, 1, 2, 2])
  const pair = sets(a + ':' + b + ':2')
  expect(size(pair.result)).toBe(size(a) + size(b) - size(pair.both))
  expect(summarize(0, [1, 2, 3, 4, 5, 6], pair.result).hits).toBe(4)
})
it('extending each seeded trial sequence preserves the previous draws', () => {
  for (const event of events.keys()) {
    const p = { event, seed: 42, count: 10 }
    expect(run({ ...p, count: 110 }).slice(0, 10)).toEqual(run(p))
  }
})
