import { it, expect } from 'vitest'
import { reaction } from './model'
const p = { a: 1, b: 2 },
  dose = { time: 1, kind: 'dose', value: 1 },
  scale = { time: 1, kind: 'scale', value: 2 }
it('preserves the balance until addition and conserves each new total', () => {
  const r = reaction(p, [dose, { ...dose, time: 5, value: 0.5 }])
  expect(r.at(0.9)).toMatchObject({ A: 1, B: 2, forward: 2, reverse: 2, net: 0 })
  expect(r.at(1)).toMatchObject({ A: 2, B: 2, net: 2 })
  expect(Math.abs(r.at(4).B - 8 / 3)).toBeLessThan(0.001)
  for (const t of [0, 1, 1.1, 3.2, 5, 6]) {
    const s = r.at(t)
    expect(s.A + s.B).toBeCloseTo(t < 1 ? 3 : t < 5 ? 4 : 4.5, 12)
  }
  expect(
    r
      .trace(10)
      .filter((s) => s.t === 1)
      .map((s) => s.A),
  ).toEqual([1, 2])
})
it('scales both rates at the event without a concentration jump', () => {
  const slow = reaction(p, [dose]),
    fast = reaction(p, [dose, scale])
  expect(fast.at(1)).toMatchObject({ forward: 8, reverse: 4, net: 4, limit: 8 / 3 })
  expect(fast.at(1.5).B).toBeCloseTo(slow.at(2).B, 12)
  const midway = reaction(p, [dose, { ...scale, time: 2 }])
  expect(midway.at(2).B).toBe(slow.at(2).B)
  expect(midway.at(2).forward).toBeCloseTo(2 * slow.at(2).forward, 12)
})
it('rejects negative concentrations, nonpositive factors and unordered events', () => {
  expect(() => reaction({ a: -1, b: 0 })).toThrow()
  expect(() => reaction(p, [{ ...scale, value: 0 }])).toThrow()
  expect(() => reaction(p, [dose, { ...dose, time: 0 }])).toThrow()
})
