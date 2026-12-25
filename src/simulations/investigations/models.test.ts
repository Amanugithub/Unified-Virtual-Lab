import { expect, it } from 'vitest'
import { transform, matrix, intersect } from './geometry'
import { press, circuit, friction, orbit, orbitalPhase } from './mechanics'
import { average, abundance, ionisation, titrate, light, heavy } from './chemistry'

it('accounts for normal force and downhill gravity on a slope', () => {
  const r = friction({ angle: 30, mass: 2, push: 0, mu: 0.4, ratio: 0.5, sliding: 0 })
  expect(r.normal).toBeCloseTo(9.8 * Math.sqrt(3), 10)
  expect(r.downhill).toBeCloseTo(9.8, 10)
  expect(r.acceleration).toBeCloseTo(4.9 - 0.98 * Math.sqrt(3), 10)
})
it('ACT-21 rigid motions preserve distances and only reflections reverse orientation', () => {
  for (const kind of [0, 1, 2, 3]) {
    const { image, reversed } = transform({ kind, x: 1, y: 2, angle: 90, dx: 3, dy: -2 })
    const [[x, y], [a, b], [c, d]] = image
    expect(Math.hypot(a - x, b - y)).toBeCloseTo(3, 12)
    expect((a - x) * (d - y) - (b - y) * (c - x)).toBeCloseTo(reversed ? -6 : 6, 12)
    if (kind === 3) expect(image[0]).toEqual([-2, 1])
  }
})
it('ACT-22 recovers an input by inversion and detects dependent columns', () => {
  const p = { a: 1, b: 2, c: 3, d: 4, x: 1, y: -1 }
  const { output, inverse, det } = matrix(p)
  expect(det).toBe(-2)
  expect(output).toEqual([-1, -1])
  const [a, b, c, d] = inverse!
  expect(matrix({ a, b, c, d, x: output[0], y: output[1] }).output).toEqual([1, -1])
  expect(matrix({ ...p, c: 2 }).inverse).toBeNull()
})
it('ACT-23 classifies distinct, parallel and coincident lines', () => {
  const p = { m: 1, n: -1, b: 1, d: 3 }
  expect(intersect(p).point).toEqual([1, 2])
  expect(intersect({ ...p, n: 1 }).solutions).toBe('None')
  expect(intersect({ ...p, n: 1, d: 1 }).solutions).toBe('Infinite')
})
it('ACT-24 transitions only above maximum static friction', () => {
  const p = { mass: 5, push: 24.5, mu: 0.5, ratio: 0.8, sliding: 0 }
  expect(friction(p)).toMatchObject({ moving: false, acceleration: 0 })
  expect(friction({ ...p, push: 25 }).acceleration).toBeCloseTo(1.08, 12)
  expect(friction({ ...p, push: 0, sliding: 1 }).acceleration).toBeCloseTo(-3.92, 12)
})
it('ACT-25 conserves current, potential differences and power', () => {
  const p = { voltage: 12, r1: 2, r2: 4, parallel: 0, open: 0 }
  expect(circuit(p)).toMatchObject({ current: 2, v1: 4, v2: 8, power: 24 })
  expect(circuit({ ...p, parallel: 1 })).toMatchObject({ current: 9, i1: 6, i2: 3, power: 108 })
  for (const parallel of [0, 1])
    expect(circuit({ ...p, parallel, open: 1 })).toMatchObject({ i1: 0, i2: 0, power: 0 })
})
it('ACT-26 trades output distance for force at equal work', () => {
  const r = press({ force: 100, a: 10, b: 40, stroke: 4 })
  expect(r).toMatchObject({ pressure: 100, output: 400, distance: 1, work: 4 })
  expect((r.output * r.distance) / 100).toBe(r.work)
})
it('ACT-27 satisfies the period law, vis-viva and equal sectors at high eccentricity', () => {
  for (const e of [0, 0.5, 0.85]) {
    const r = orbit({ a: 4, e, phase: 0 })
    expect(r.period).toBe(8)
    for (const phase of [5, 93, 171, 292]) {
      const { x, y } = r.at(phase)
      expect(orbitalPhase(x + 4 * e, y, e)).toBeCloseTo(phase, 9)
    }
    expect(r.r).toBeCloseTo(4 * (1 - e), 12)
    expect(r.at(180).r).toBeCloseTo(4 * (1 + e), 12)
    for (const start of [0, 90, 180, 330]) {
      let area = 0
      for (let i = 0; i < 3000; i++) {
        const u = r.at(start + i / 100),
          v = r.at(start + (i + 1) / 100)
        area += (u.x * v.y - v.x * u.y) / 2
      }
      expect(area).toBeCloseTo(r.area, 5)
    }
    expect(r.r * r.speed).toBeCloseTo(r.at(180).r * r.at(180).speed, 11)
  }
})
it('ACT-28 reproduces the textbook silver example and inverse mixture', () => {
  expect(average(51.84)).toBeCloseTo(107.868131072, 10)
  expect(average(100)).toBe(light)
  expect(average(0)).toBe(heavy)
  expect(abundance(average(37))).toBeCloseTo(37, 10)
})
it('ACT-29 conserves mass, uses the positive root and mirrors acid and base pH', () => {
  for (const c of [0.001, 0.1, 1])
    for (const k of [1e-7, 0.000018, 0.01]) {
      const r = ionisation(c, k, 0)
      expect(r.x).toBeGreaterThan(0)
      expect(r.x).toBeLessThan(c)
      expect(r.x ** 2 / (c - r.x)).toBeCloseTo(k, 12)
      expect(r.ph + ionisation(c, k, 1).ph).toBeCloseTo(14, 12)
    }
  expect(ionisation(0.001, 0.000018, 0).percent).toBeGreaterThan(5)
})
it('ACT-30 models water at equivalence and a steep continuous jump', () => {
  const sample = (v: number) => titrate(0.1, 10, 0.1, v)
  expect(sample(0).ph).toBeCloseTo(1, 10)
  expect(sample(10)).toMatchObject({ ph: 7, eq: 10, phase: 'Equivalent' })
  expect(sample(9.99).ph).toBeLessThan(5)
  expect(sample(10.05).ph).toBeGreaterThan(10)
  expect(titrate(0.2, 12.5, 0.05, 50).ph).toBe(7)
})
