import { it, expect } from 'vitest'
import * as P from './physics'
import * as C from './chemistry'
import * as M from './maths'
import { defaults, type Inputs } from '../../framework/contracts'
import { catalogue } from '../catalogue'
import { registry } from '../registry'

it('resolves asymmetric tensions and closes the force polygon', () => {
  for (const left of [10, 30, 60, 80])
    for (const right of [10, 35, 80]) {
      const p = { left, right, weight: 100, pull: 0 }
      expect(P.balance({ ...p, pull: P.balance(p).R }).error).toBeLessThan(1e-10)
    }
  expect(P.balance({ left: 30, right: 30, weight: 90, pull: 90 }).L).toBeCloseTo(90)
})
it('distinguishes axial and equatorial probes and cancellation', () => {
  const m = { angle: 0, strength: 120, earth: 0 }
  expect(P.magnet(m, 2, 0)?.bx).toBeCloseTo(30)
  expect(P.magnet(m, 0, 2)?.bx).toBeCloseTo(-15)
  expect(P.magnet({ ...m, angle: 90, earth: 15, mx: 1 }, 3, 0)?.direction).toBeNull()
  expect(P.magnet(m, 0, 0)).toBeNull()
})
it('reverses field without reversing attraction', () => {
  const p = { turns: 100, length: 20, core: 0, gap: 2, area: 4, load: 80 }
  expect(P.coil(p, -2).B).toBeCloseTo(-P.coil(p, 2).B, 10)
  expect(P.coil(p, -2).force).toBeCloseTo(4 * P.coil(p, 1).force, 10)
  expect(P.wire(2, 5)).toBe(8)
})
it('converges to a linear profile with no overshoot or endpoint drift', () => {
  const p = {
    hot: 80,
    room: 20,
    thickness: 20,
    wall: 0,
    seconds: 0,
    h: 10,
    area: 100,
    emissivity: 0.8,
  }
  expect(P.transfer(p).conduction).toBeCloseTo(1.2)
  expect(P.transfer(p, 20).total).toBe(0)
  expect(P.profile(p)[20]).toBe(20)
  for (const wall of [0, 1, 2, 3])
    for (const seconds of [1, 50, 1200]) {
      const values = P.profile({ ...p, seconds, wall })
      expect(values[0]).toBe(80)
      expect(values.at(-1)).toBe(20)
      expect(values.every((v) => v >= 20 && v <= 80)).toBe(true)
    }
  expect(P.profile({ ...p, seconds: 1200, wall: 3 })[20]).toBeCloseTo(50)
})
it('computes rail contact and contraction on opposite sides of installation', () => {
  const p = { length: 10, material: 0, clearance: 6 }
  expect(P.rail(p, 70).gap).toBeCloseTo(0)
  expect(P.rail(p, 0).gap).toBeCloseTo(8.4)
})
it('uses the round-trip delay and half-pulse separation', () => {
  const p = { medium: 0, distance: 17.15, spacing: 5, width: 2, reflect: 80, progress: 10 }
  expect(P.echo(p).time).toBeCloseTo(100)
  expect(P.echo(p).signal(100)).toBeCloseTo(0.8)
  expect(P.echo(p).resolution).toBe(1)
})
it('decreases metal resistance with increasing cross-section', () => {
  const p = { temp: 20, kind: 0, length: 10, volts: 20, area: 1 }
  expect(C.metal(p).resistance).toBeCloseTo(0.168)
  expect(C.metal({ ...p, area: 2 }).current).toBeCloseTo(2 * C.metal(p).current)
})
it('balances monovalent salts including dilute water and both weak parents', () => {
  const p = { kind: 0, c: 0.1, pka: 4.76, pkb: 4.76 }
  expect(C.salt(p).ph).toBeCloseTo(7)
  expect(C.salt({ ...p, kind: 1 }).ph).toBeCloseTo(8.88, 2)
  expect(C.salt({ ...p, kind: 2 }).ph).toBeCloseTo(5.12, 2)
  expect(C.salt({ ...p, kind: 3 }).ph).toBeCloseTo(7)
  for (const kind of [0, 1, 2, 3])
    expect(Math.abs(C.salt({ ...p, kind }).residual)).toBeLessThan(1e-12)
})
it('changes cell conductance without changing solution conductivity', () => {
  const p = { kind: 0, c: 0.01, volts: 2, area: 2, gap: 2 }
  expect(C.conduct(p).k).toBeCloseTo(1.264)
  expect(C.conduct({ ...p, gap: 1 }).current).toBeCloseTo(5.056)
  expect(C.conduct({ ...p, kind: 3 }).current).toBe(0)
})
it('checks mass and charge independently in acidic and alkaline equations', () => {
  const p = { oxidant: 1, kind: 0, protons: 8, iron: 5, water: 4 }
  expect(C.redox(p).balanced).toBe(true)
  expect(C.redox({ ...p, iron: 4 }).balanced).toBe(false)
  expect(C.redox({ ...p, water: 5 }).balanced).toBe(false)
  expect(C.redox({ ...p, kind: 1, water: 7, protons: 14, iron: 6 }).balanced).toBe(true)
  expect(C.alkaline({ oxidant: 2, sulfite: 3, hydroxide: 2, water: 1 }).balanced).toBe(true)
})
it('inverts the vapour curve and preserves saturated pressure at double volume', () => {
  for (const kind of [0, 1]) {
    const p = { kind, external: 40, temp: 50, volume: 1, elapsed: 500 }
    expect(C.vapor(p, C.vapor(p).boiling).pressure).toBeCloseTo(40, 8)
    expect(C.headspace({ ...p, volume: 2 }).moles).toBeCloseTo(2 * C.headspace(p).moles, 8)
  }
})
it('uses two soap ions per divalent ion and caps removal at the available oil', () => {
  const p = { kind: 0, hardness: 3, dose: 5, cmc: 2, oil: 3, time: 30 }
  expect(C.wash(p).removed).toBe(0)
  expect(C.wash({ ...p, kind: 1 }).removed).toBeGreaterThan(0)
  expect(C.wash(p, 30).removed).toBeLessThanOrEqual(3)
})
it('projects onto vertical and oblique lines', () => {
  const p = { x: 2, y: 4, ax: -2, ay: 1, trial: 1 }
  expect(M.line(p, 90).distance).toBeCloseTo(4)
  const r = M.line(p, 45)
  expect((p.x - r.fx) * r.dx + (p.y - r.fy) * r.dy).toBeCloseTo(0)
  expect(r.trial).toBeGreaterThan(r.distance)
})
it('distinguishes zero profit from first positive unit and residual book value', () => {
  const p = { units: 40, price: 30, cost: 15, discount: 0, fixed: 600 }
  expect(M.business(p).profit).toBe(0)
  expect(M.business({ ...p, discount: 50 }).threshold).toBeNull()
  expect(M.business({ ...p, discount: 20 }, 67).profit).toBe(3)
  expect(M.asset({ asset: 1000, rate: 20 }, 10).straight).toBe(0)
  expect(M.asset({ asset: 1000, rate: 20 }, 2).declining).toBeCloseTo(640, 9)
})
it('agrees with exhaustive production plans and respects both shipment totals', () => {
  for (const hours of [4, 11, 16, 30])
    for (const stock of [3, 8, 19, 30]) {
      const p = { hours, stock, a: 5, b: 4, x: 2, y: 3, whole: 1 }
      let max = 0
      for (let x = 0; x <= 15; x++)
        for (let y = 0; y <= 15; y++)
          if (2 * x + y <= hours && x + 2 * y <= stock) max = Math.max(max, 5 * x + 4 * y)
      expect(M.plan(p).optimal).toBe(max)
      expect(M.plan(p).continuous).toBeGreaterThanOrEqual(max - 1e-9)
    }
  const f = M.freight({ north: 60, east: 50, ship: 20, ne: 4, nw: 2, se: 3, sw: 5 })
  expect(f.loads).toEqual([20, 40, 30, 10])
  expect(f.best).toBe(10)
  expect(f.min).toBe(260)
})
it.each(catalogue.slice(75, 90))('$title has finite readings at its limits', async ({ id }) => {
  const { default: d } = await registry[id]!()
  for (const edge of ['min', 'max'] as const) {
    const p: Inputs = Object.fromEntries(d.fields.map((f) => [f.key, f[edge]]))
    for (const v of [p, ...d.fields.map((f) => ({ ...defaults(d), [f.key]: f[edge] }))]) {
      expect(Object.values(d.view(v, 0).readings).join(' ')).not.toMatch(/NaN|Infinity|undefined/)
    }
  }
})
