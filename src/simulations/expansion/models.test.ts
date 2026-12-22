import { expect, it } from 'vitest'
import { electric, streamlines, induction, collision, oscillate, flow } from './physics'
import { molecule } from './molecule'
import { allowed, cloud } from './orbitals'
import { elements, energy } from './elements'
import { ionic, cell } from './electro'
import { conicGraph, section, wave, optimum, combine, count, arrangements } from './maths'

it('adds signed potentials and vector fields independently, including coincident sources', () => {
  const p = { q1: 2, q2: -2, x1: -2, x2: 2, y1: 0, y2: 0, x: 0, y: 0 }
  expect(electric(p)).toMatchObject({ ex: 9, ey: 0, v: 0 })
  expect(electric({ ...p, q2: 2 })).toMatchObject({ ex: 0, v: 18 })
  expect(electric(p, 2, 0)).toBeNull()
  expect(streamlines({ ...p, x1: 2 })).toEqual([])
})
it('agrees with a finite difference of flux linkage and separates emf from current', () => {
  const p = { position: -4, flux: 2, speed: 4, turns: 100, flip: 0, resistance: 5, open: 0 }
  const derivative = (induction(p, -3.996).flux - induction(p, -4.004).flux) / 0.002
  expect(induction(p).emf).toBeCloseTo(-100 * derivative, 6)
  expect(induction({ ...p, flip: 1, open: 1 })).toMatchObject({
    emf: -induction(p).emf,
    current: 0,
  })
})
it('conserves momentum and uses approach speed only when the carts meet', () => {
  for (const bounce of [0, 0.3, 1]) {
    const r = collision({ left: 2, right: 3, u: 5, v: 1, bounce })
    expect(2 * r.a + 3 * r.b).toBeCloseTo(13)
    expect(r.b - r.a).toBeCloseTo(4 * bounce)
    expect(r.loss).toBeCloseTo(9.6 * (1 - bounce ** 2))
  }
  expect(collision({ left: 1, right: 1, u: -3, v: 4, bounce: 1 })).toMatchObject({
    a: -3,
    b: 4,
    loss: 0,
    impulse: 0,
  })
})
it('conserves oscillator energy across phases', () => {
  for (const phase of [0, 35, 90, 180, 270, 360]) {
    const r = oscillate({ amplitude: 0.5, spring: 8, mass: 2, phase })
    expect(r.period).toBeCloseTo(Math.PI)
    expect(r.potential + r.kinetic).toBeCloseTo(1)
    expect(r.acc).toBeCloseTo(-4 * r.x)
  }
})
it('halving diameter quadruples velocity and preserves total pressure', () => {
  const r = flow({ inlet: 8, outlet: 4, speed: 1, pressure: 180, density: 1000 })
  expect(r.speed).toBe(4)
  expect(r.pressure).toBe(172.5)
  expect(r.rate).toBeCloseTo(5.026548)
})
it('saturates every atom at every available attachment site', () => {
  for (const ether of [0, 1])
    for (let carbon = 2; carbon <= 6; carbon++)
      for (let site = 1; site <= carbon - ether; site++) {
        const { atoms } = molecule({ carbon, site, ether })
        expect(atoms.filter((a) => a.kind === 'H')).toHaveLength(2 * carbon + 2)
        expect(atoms.filter((a) => a.kind === 'O')).toHaveLength(1)
        atoms.forEach((a, i) =>
          expect(atoms.filter((b) => b.parent === i).length + Number(a.parent >= 0)).toBe(
            { C: 4, H: 1, O: 2 }[a.kind],
          ),
        )
      }
  expect(molecule({ ether: 1, carbon: 4, site: 1 }).name).toBe('1-methoxypropane')
})
it('excludes forbidden states and samples opposite p lobes with opposite signs', () => {
  expect(allowed(2, 2, 1)).toBe(false)
  expect(cloud(3, 1, 2)).toEqual([])
  const dots = cloud(2, 1, 0)
  expect(dots).toHaveLength(1000)
  expect(dots.every((d) => d.phase === d.pos[2] > 0)).toBe(true)
  expect(new Set(cloud(2, 0, 0).map((d) => d.phase)).size).toBe(2)
})
it('keeps the periodic positions unique and limits numerical data to H through Kr', () => {
  expect(new Set(elements.map((e) => e.col + ',' + e.row)).size).toBe(118)
  expect(elements[1]).toMatchObject({ group: '18', period: 1 })
  expect(elements[71]).toMatchObject({ symbol: 'Hf', group: '4' })
  expect(energy).toHaveLength(36)
  expect(elements[10].ev).toBe(5.139)
  expect(elements[36].ev).toBeUndefined()
})
it('reduces ion ratios independently of the total charge and mobility', () => {
  const p = { metal: 1, nonmetal: 2, positive: 6, negative: 4, molten: 1 }
  expect(ionic(p)).toMatchObject({ formula: 'Mg3N2', net: 0, conducts: true, given: 12 })
  expect(ionic({ ...p, negative: 3 })).toMatchObject({ net: 3, conducts: false })
  expect(ionic({ ...p, molten: 0 }).conducts).toBe(false)
})
it('reverses the voltmeter when swapping leads and resolves concentration cells', () => {
  const p = { left: 0, right: 1, ca: 1, cb: 1, bridge: 0 }
  expect(cell(p).difference).toBeCloseTo(1.1)
  expect(cell({ ...p, left: 1, right: 0 }).difference).toBeCloseTo(-1.1)
  expect(cell({ ...p, left: 1, ca: 0.01 }).voltage).toBeCloseTo(0.05916, 6)
  expect(cell({ ...p, left: 1 }).positive).toBe('Neither')
  expect(cell({ ...p, bridge: 1 }).active).toBe(false)
})
it('every conic sample lies on both the cone and cutting plane', () => {
  for (const [i, tilt] of [0, 25, 45, 65].entries()) {
    const r = section({ tilt, offset: 1 })
    expect(r.type).toBe(['Circle', 'Ellipse', 'Parabola', 'Hyperbola'][i])
    const points = r.slices.flat()
    expect(points.length).toBeGreaterThan(50)
    expect(
      points.every(
        ({ xyz: [x, z, y] }) =>
          Math.abs(x * x + y * y - z * z) < 1e-8 && Math.abs(z - 1 - r.slope * x) < 1e-8,
      ),
    ).toBe(true)
  }
})
it('respects trig phase, period and tangent poles', () => {
  const p = { freq: 2, amp: -2, lift: 1, shift: 30, angle: 75, fn: 0 }
  expect(wave(p)).toMatchObject({ value: -1, period: 180 })
  expect(wave({ ...p, fn: 2 })).toMatchObject({ value: null, period: 90 })
})
it('finds the interior maximum and checks both endpoints', () => {
  for (const [problem, expected] of [225, 16000, 18].entries()) {
    const p = { resource: 60, problem, size: 0 },
      r = optimum(p)
    expect(optimum(p, r.at)).toMatchObject({ value: expected, derivative: 0 })
    expect(optimum(p, r.at).second).toBeLessThan(0)
    expect(optimum(p, r.max).value + r.value).toBe(0)
  }
})
it('composes in either order and propagates invalid domains', () => {
  const f = (x: number) => x + 2,
    g = (x: number) => x * x
  expect(combine(f, g, 2, 0)).toBe(16)
  expect(combine(f, g, 2, 1)).toBe(6)
  expect(combine(f, g, 0, 6)).toBeNaN()
  expect(combine(Math.sqrt, f, -2, 0)).toBeNaN()
})
it('enumerates distinct selections and checks the binomial row sum', () => {
  expect(arrangements(3, 2, false)).toEqual(['AB', 'AC', 'BC'])
  expect(arrangements(3, 2, true)).toHaveLength(6)
  expect(count(12, 12).permutations).toBe(479001600)
  expect(count(5, 6).combinations).toBe(0)
  for (let n = 0; n <= 12; n++)
    expect(
      Array.from({ length: n + 1 }, (_, r) => count(n, r).combinations).reduce((a, b) => a + b),
    ).toBe(2 ** n)
})

it('continues both hyperbola branches past the physical cone and joins ellipse tips', () => {
  for (const tilt of [0, 44, 45, 46, 65]) {
    const lines = conicGraph({ tilt, offset: 1 }, -100, 100)
    expect(lines).toHaveLength(tilt > 45 ? 4 : 2)
    const t = (tilt * Math.PI) / 180
    expect(
      lines
        .flat()
        .every(
          ([u, v]) => Math.abs((u * Math.cos(t)) ** 2 + v * v - (1 + u * Math.sin(t)) ** 2) < 1e-7,
        ),
    ).toBe(true)
  }
})
