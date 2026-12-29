import { it, expect } from 'vitest'
import { household, nuclear, detector, budget, economy, routes } from './models'
it('separates the lamp bill from independent resistor bands', () => {
  const p = { lamp: 0, count: 4, hours: 5, price: 2, first: 3, second: 7, power: 2, ring: 0 }
  expect(household(p)).toMatchObject({
    energy: 6,
    cost: 12,
    efficacy: 80,
    ohms: 4700,
    low: 4465,
    high: 4935,
  })
  expect(household({ ...p, lamp: 2, ring: 1 })).toMatchObject({ energy: 36, low: 4230, high: 5170 })
  expect(household(p, 0).energy).toBe(0)
})
it('reverses the sign of Q and scales the total without changing binding energy', () => {
  const p = { events: 2, reverse: 0, answer: 1 }
  const r = nuclear(p)
  expect(r.correct).toBe(true)
  expect(r.q).toBeCloseTo(2.224, 3)
  expect(nuclear({ ...p, reverse: 1, answer: 2 })).toMatchObject({ correct: true, total: -r.total })
  expect(nuclear({ ...p, events: 4 }).joules).toBeCloseTo(1.4256e-12, 15)
  expect(nuclear({ ...p, answer: 3 }).correct).toBe(false)
})
it('distinguishes the count rate from the accumulation interval', () => {
  const p = { distance: 2, time: 4, layers: 0 }
  expect(detector(p).expected).toBe(256)
  expect(detector({ ...p, layers: 2 })).toEqual(detector(p, 4))
  expect(detector({ ...p, time: 0 })).toMatchObject({ rate: 64, expected: 0 })
})
it('taxes only the new portion across each boundary', () => {
  const p = { gross: 12000, deduction: 1000, basket: 2000, sales: 10, top: 30 }
  expect(budget(p)).toMatchObject({ direct: 1600, indirect: 200, remaining: 8200 })
  for (const [threshold, tax] of [
    [3000, 0],
    [6000, 300],
    [11000, 1300],
  ]) {
    const b = budget(p, threshold)
    expect(b.direct).toBe(tax)
    expect(budget(p, threshold + 1).direct - tax).toBeCloseTo(b.marginal / 100, 10)
  }
  expect(budget(p, 0)).toMatchObject({ taxable: 0, direct: 0, effective: 0 })
})
it('balances mass even at zero recovery and separates stoichiometry from yield', () => {
  routes.forEach(({ input, target }, route) => {
    const p = { route, feed: input, yieldPct: 100 }
    for (const y of [0, 40, 100]) {
      const r = economy(p, y)
      expect(r.theoretical).toBeCloseTo(target, 10)
      expect(r.byproduct + r.recovered + r.unrecovered).toBeCloseTo(input, 10)
      expect(r.percent).toBeCloseTo((100 * target) / input)
      expect(r.efficiency).toBeCloseTo((y * target) / input)
    }
  })
})
