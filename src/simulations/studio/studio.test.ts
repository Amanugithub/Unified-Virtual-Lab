import { it, expect } from 'vitest'
import { rotor, machine, capacitor, nucleus, carriers } from './physics'
import { geometry, lake, crystal, corrosion, chain } from './chemistry'
import { complex, draw, sampleStats, estimate, truth, finance, triangles, integral } from './maths'
it('matches angular work to kinetic energy for a loaded arm', () => {
  const p = {
    mass: 2,
    radius: 1,
    arm: 2,
    load: 1,
    force: 3,
    shape: 0,
    angle: 90,
    start: -2,
    time: 3,
  }
  const r = rotor(p)
  expect(r.I).toBe(5)
  expect(r.alpha).toBeCloseTo(1.2)
  expect(r.energy - 10).toBeCloseTo(r.torque * r.theta, 10)
  expect(rotor({ ...p, angle: 180 }).torque).toBe(0)
})
it('distinguishes alternating and commutated torque at the same orientation', () => {
  const p = {
    turns: 100,
    area: 100,
    field: 0.5,
    reverse: 0,
    angle: 90,
    rpm: 600,
    current: 2,
    split: 0,
  }
  expect(machine(p).emf).toBeCloseTo(10 * Math.PI, 9)
  expect(machine(p, 270).torque).toBeCloseTo(1)
  expect(machine({ ...p, split: 1 }, 270).torque).toBeCloseTo(-1)
  expect(machine({ ...p, reverse: 1 }).emf).toBeCloseTo(-10 * Math.PI, 9)
  expect(machine(p, 180).emf).toBe(0)
})
it('matches complementary RC transients and both network laws', () => {
  const p = {
    area: 100,
    gap: 1,
    k: 1,
    resistance: 10,
    volts: 10,
    second: 1,
    network: 0,
    discharge: 0,
    time: 0,
  }
  const r = capacitor(p)
  expect(r.c).toBeCloseTo(0.088541878, 8)
  expect(capacitor(p, r.tau).v).toBeCloseTo(6.3212, 4)
  expect(capacitor({ ...p, discharge: 1 }, r.tau).v + capacitor(p, r.tau).v).toBeCloseTo(10)
  expect(capacitor({ ...p, network: 1 }).c).toBeCloseTo(1 + r.c)
  const series = capacitor({ ...p, network: 2 }, 10)
  expect(series.v1 + series.q / p.second).toBeCloseTo(series.v, 9)
})
it('uses atomic masses consistently and leaves missing isotopes blank', () => {
  expect(nucleus(1, 0)?.binding).toBe(0)
  expect(nucleus(1, 1)?.binding).toBeCloseTo(2.2246, 4)
  expect(nucleus(2, 2)?.binding).toBeCloseTo(28.296, 3)
  expect(nucleus(8, 8)?.per).toBeCloseTo(7.976, 3)
  expect(nucleus(26, 30)?.per).toBeCloseTo(8.79, 2)
  expect(nucleus(1, 36)).toBeNull()
})
it('satisfies mass action and charge neutrality, including intrinsic silicon', () => {
  for (const doping of [0, 1, 10, 100])
    for (const type of [0, 1]) {
      const r = carriers({ type, doping, saturation: 1, bias: 0, ideality: 1 })
      expect(r.electrons * r.holes).toBeCloseTo(1, 10)
      expect(r.electrons - r.holes).toBeCloseTo(type ? -doping : doping, 10)
      expect(r.current).toBe(0)
    }
  expect(
    carriers({ type: 0, doping: 0, saturation: 2, ideality: 1, bias: -0.8 }).current,
  ).toBeCloseTo(-2e-6, 10)
})
it('accounts for terminal electrons and the 3D bond angles', () => {
  ;[8, 8, 8, 16, 24, 40, 48].forEach((e, i) => {
    const m = geometry(i)
    expect(m.electrons).toBe(e)
    expect(m.points).toHaveLength(m.bonds + m.lone)
    const [a, b] = m.points
    const angle = (Math.acos(a.reduce((s, v, j) => s + v * b[j], 0)) * 180) / Math.PI
    expect(angle).toBeCloseTo(i === 5 ? 120 : m.angle, 2)
  })
})
it('tracks oxygen supply, uptake and delayed depletion', () => {
  const p = { nutrients: 0, oxygen: 9, waste: 10, air: 0 }
  const rows = lake(p)
  expect(rows[1].demand).toBeCloseTo(8.052)
  expect(rows[1].oxygen).toBeCloseTo(6.71)
  expect(rows.every((r) => r.oxygen >= 0 && r.demand >= 0 && r.nutrients >= 0)).toBe(true)
  expect(lake({ ...p, air: 0.5 })[5].oxygen).toBeGreaterThan(rows[5].oxygen)
})
it('counts fractions rather than the number of spheres in cubic cells', () => {
  expect([0, 1, 2, 3, 4].map((i) => crystal(i).reduce((s, v) => s + v.share, 0))).toEqual([
    1, 2, 4, 8, 2,
  ])
  for (const i of [3, 4])
    expect(crystal(i).reduce((s, v) => s + (v.species ? 1 : -1) * v.share, 0)).toBe(0)
})
it('uses up sacrificial material before attacking exposed iron', () => {
  const p = { air: 1, water: 1, coat: 2, scratch: 1, salt: 1, zinc: 30, days: 10 }
  expect(corrosion(p)).toMatchObject({ remaining: 0, attack: 0 })
  expect(corrosion(p, 11).attack).toBe(3)
  expect(corrosion({ ...p, air: 0 }, 15).attack).toBe(0)
  expect(corrosion({ ...p, coat: 3 }).attack).toBe(60)
})
it('caps chain length at the feed and conserves repeat mass', () => {
  const m = chain({ kind: 0, steps: 14, feed: 10 })
  expect(m).toMatchObject({ used: 10, left: 0, conversion: 100, molar: 280.5 })
})
it('rotates through i and rejects division by the origin', () => {
  const p = { a: 2, b: 1, c: 0, d: 1, op: 2, power: 2 }
  expect(complex(p)).toEqual([-1, 2])
  expect(complex({ ...p, op: 3 })).toEqual([1, -2])
  expect(complex({ ...p, op: 3, d: 0 })).toBeNull()
  expect(complex({ ...p, op: 5 })?.[1]).toBeCloseTo(4)
})
it('replays each sampling design without replacement and agrees on a census', () => {
  for (let method = 0; method < 5; method++) {
    const p = { method, groups: 3, seed: 12, trials: 50 },
      r = draw(p)
    expect(new Set(r.ids).size).toBe(30)
    expect(draw(p).ids).toEqual(r.ids)
    expect(draw({ ...p, groups: 10 }).mean).toBe(truth)
    if (method === 1) expect(r.ids.filter((i) => i >= 60)).toHaveLength(12)
    if (method === 4) {
      expect(estimate(p).bias).toBeLessThan(-5)
      expect(estimate(p).spread).toBeCloseTo(0)
    }
  }
})
it('amortizes to zero, handles zero rate and caps early payments', () => {
  const p = { mode: 1, principal: 12000, rate: 12, years: 1, extra: 0, deposit: 0 }
  expect(finance({ ...p, rate: 0 }).base).toBe(1000)
  expect(finance(p).base).toBeCloseTo(1066.19, 2)
  const early = finance({ ...p, extra: 500 })
  expect(early.payoff).toBeLessThan(12)
  expect(early.rows[12].paid - early.rows[12].interest).toBeCloseTo(12000, 7)
  expect(finance({ ...p, mode: 0 }).rows[12].balance).toBeCloseTo(13521.9, 2)
})
it('handles SSS, SAS, ASA and all three SSA solution counts', () => {
  const p = { mode: 2, angle: 30, second: 60, a: 3, b: 4, c: 5 }
  expect(triangles(p)).toHaveLength(2)
  expect(triangles({ ...p, a: 2 })).toHaveLength(1)
  expect(triangles({ ...p, a: 1 })).toHaveLength(0)
  expect(triangles({ ...p, mode: 0 })[0].area).toBeCloseTo(6)
  expect(triangles({ ...p, mode: 1, angle: 90 })[0].a).toBeCloseTo(Math.sqrt(41))
  expect(triangles({ ...p, mode: 3 })[0].a).toBeCloseTo(2.5)
})
it('converges to exact region and washer measures on either side of a crossing', () => {
  for (let kind = 0; kind < 6; kind++)
    for (const mode of [0, 1]) {
      const r = integral({
        length: 3,
        height: 2,
        offset: 1,
        kind,
        mode,
        rule: 1,
        first: 1.5,
        second: 4,
        slices: 4000,
      })
      expect(r.approx).toBeCloseTo(mode ? r.volume : r.exactArea, 3)
    }
})

it('compares a manual sample with the same population as a random draw', () => {
  expect(sampleStats([])).toBeNull()
  const s = sampleStats([0, 60])!
  expect(s.mean).toBe(52.5)
  expect(s.groupB).toBe(1)
  expect(s.error).toBeCloseTo(-7.4, 10)
})
