import { it, expect } from 'vitest'
import { equilibrium, cell, fountain, solvay, factory } from './models'

it('solves both equilibria in either direction while conserving the stoichiometric inventory', () => {
  for (const kind of [0, 1])
    for (const product of [0, 10])
      for (const volume of [1, 2, 10])
        for (const constant of [0.1, 1, 10]) {
          const p = { kind, product, volume, constant, left: 1, right: 1 }
          const {
            final: [a, b, c],
            reaction,
            extent,
            quotient,
          } = equilibrium(p)
          expect(Math.min(a, b, c)).toBeGreaterThanOrEqual(0)
          expect(
            (c / volume) ** 2 / ((a / volume) ** reaction.a * (b / volume) ** reaction.b),
          ).toBeCloseTo(constant, 8)
          expect(a + (reaction.a * (c - product)) / 2).toBeCloseTo(1, 10)
          expect(b + (reaction.b * (c - product)) / 2).toBeCloseTo(1, 10)
          expect(Math.sign(extent)).toBe(Math.sign(constant - quotient))
        }
})
it('keeps an equilibrated mixture stationary but responds to compression', () => {
  const p = { kind: 0, left: 1, right: 1, product: 1, constant: 1, volume: 1 }
  expect(equilibrium(p).extent).toBe(0)
  expect(equilibrium(p, 2).extent).toBeLessThan(0)
})
it('counts transferred electrons and energy independently of side reactions', () => {
  const p = { kind: 0, charge: 12, efficiency: 100, voltage: 4 }
  const r = cell(p)
  expect(r).toMatchObject({ metal: 4, usefulMass: 108, gas: 3, loss: 0 })
  expect(r.energy).toBeCloseTo((12 * 96485 * 4) / 3600000)
  expect(cell({ ...p, efficiency: 50 })).toMatchObject({
    usefulMass: 54,
    energy: r.energy,
    loss: 6,
  })
  expect(cell({ ...p, kind: 1 })).toMatchObject({
    gas: 6,
    hydrogen: 6,
    alkali: 12,
    usefulMass: 480,
  })
  expect(cell(p, 0)).toMatchObject({ energy: 0, usefulMass: 0 })
})
it('vents without filling and preserves the isothermal gas balance when sealed', () => {
  const p = { ammonia: 80, lift: 5, vent: 0, time: 6 }
  expect(fountain(p, 0)).toMatchObject({ pressure: 100, fill: 0, drive: 0 })
  expect(fountain({ ...p, vent: 1 })).toMatchObject({ pressure: 100, fill: 0, drive: 0 })
  expect(fountain({ ...p, ammonia: 0 }).fill).toBe(0)
  expect(fountain({ ...p, ammonia: 10, lift: 20 }).fill).toBe(0)
  for (const t of [1, 2, 4, 8, 12, 18]) {
    const r = fountain(p, t)
    expect(r.pressure * (1 - r.fill / 100)).toBeCloseTo(100 - r.dissolved, 9)
    expect(r.fill).toBeGreaterThanOrEqual(0)
    expect(r.fill).toBeLessThan(100)
  }
  expect(fountain(p, 18).pressure).toBeGreaterThan(fountain(p, 3).pressure)
})
it('limits Solvay production by the scarcer feed and balances the ammonia loop', () => {
  for (const salt of [2, 12, 16, 40])
    for (const recycle of [0, 75, 100]) {
      const r = solvay({ salt, stone: 8, recycle })
      expect(r.soda).toBe(106 * Math.min(salt / 2, 8))
      expect(r.recovered + r.makeup).toBeCloseTo(r.bicarbonate)
      expect((salt - r.saltLeft) * 58.5 + (8 - r.stoneLeft) * 100).toBeCloseTo(r.soda + r.chloride)
    }
})
it('closes all three factory mass budgets including rejects, gypsum and volatiles', () => {
  for (const kind of [0, 1, 2])
    for (const cullet of [0, 25, 100])
      for (const quality of [50, 95, 100]) {
        const p = { kind, cullet, quality, feed: 100, gypsum: 5, stage: 3 }
        const r = factory(p)
        expect(r.product + r.reject + r.loss).toBeCloseTo(100 + r.gypsum, 10)
        expect(factory({ ...p, stage: 0 }).current).toBe(100)
        expect(r.current).toBeCloseTo(r.product + r.reject)
        if (!kind && cullet === 100) expect(r.loss).toBe(0)
        if (kind === 1) expect(r.loss).toBe(20)
        if (kind === 2) expect(r.current).toBeCloseTo(70.35)
      }
})
