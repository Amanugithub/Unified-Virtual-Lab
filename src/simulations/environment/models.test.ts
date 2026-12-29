import { expect, it } from 'vitest'
import { condensation, polymer, nitrogen, climate, atmosphere } from './models'
it('conserves mass at every step and keeps both ends of a finite chain', () => {
  for (const kind of [0, 1]) {
    for (let links = 0; links < 12; links++) {
      const r = condensation({ kind, links })
      expect(r.acids + r.partners).toBe(links + 1)
      expect(r.chain + r.water + r.free).toBe(kind ? 1368 : 1572)
      expect(r.water).toBe(links * 18)
    }
    const r = condensation({ kind, links: 11 })
    expect(r.repeat).toBe(kind ? 192 : 226)
    expect(r.chain).toBe(6 * r.repeat + 18)
    expect(r.free).toBe(0)
  }
})
it('separates heating and cross-links from pull and recovers on release', () => {
  const p = { branch: 40, cross: 0, heat: 40, load: 64 }
  expect(polymer(p).strain).toBeCloseTo(25)
  expect(polymer({ ...p, cross: 40 }).strain).toBeCloseTo(10)
  expect(polymer({ ...p, heat: 100 }).strain).toBeGreaterThan(25)
  expect(polymer({ ...p, branch: 0 }).strain).toBeLessThan(25)
  expect(polymer(p, 0).strain).toBe(0)
})
it('conserves a tagged nitrogen pulse for all three sources and extreme weather', () => {
  for (const source of [0, 1, 2])
    for (const rain of [0, 30, 100])
      for (const cover of [0, 50, 100])
        for (let day = 0; day <= 30; day++) {
          const { water, ...pools } = nitrogen({ source, rain, cover, day, dose: 100 })
          expect(Object.values(pools).reduce((s, n) => s + n, 0)).toBeCloseTo(100, 9)
          expect(Math.min(...Object.values(pools))).toBeGreaterThanOrEqual(0)
          if (!rain) expect(water).toBe(0)
          if (!cover) expect(pools.plants).toBe(0)
        }
})
it('distinguishes nitrate runoff from nitrogen yet to be mineralized', () => {
  const p = { source: 2, rain: 50, cover: 0, day: 1, dose: 100 }
  expect(nitrogen(p).stream).toBeCloseTo(8)
  expect(nitrogen({ ...p, source: 1 }).stream).toBeCloseTo(0.064)
})
it('balances radiation at both the surface and the top of the atmosphere', () => {
  const p = { absorption: 78, albedo: 30, solar: 1360 }
  const r = climate(p)
  expect(r.kelvin).toBeCloseTo(288.011, 3)
  expect(r.absorbed).toBe(238)
  expect(climate(p, 0).warming).toBe(0)
  expect(climate(p, 100).kelvin / climate(p, 0).kelvin).toBeCloseTo(2 ** 0.25, 9)
  for (const a of [0, 20, 78, 100]) {
    const x = climate(p, a)
    expect(x.window + x.back + x.reflected).toBeCloseTo(340, 10)
    expect(x.surface).toBeCloseTo(x.absorbed + x.back, 10)
  }
})
it('respects rain dilution, zero light and the absence of reactants', () => {
  const p = { time: 12, sulfur: 20, nitrogen: 40, litres: 10, sun: 80, voc: 50, catalyst: 40 }
  const r = atmosphere(p)
  expect(atmosphere(p, 0).ph).toBeCloseTo(5.6)
  expect(atmosphere({ ...p, litres: 20 }).ph).toBeCloseTo(
    atmosphere({ ...p, nitrogen: 20, sulfur: 10 }).ph,
  )
  expect(atmosphere({ ...p, litres: 20 }).ph).toBeGreaterThan(r.ph)
  expect(atmosphere({ ...p, sun: 0 })).toMatchObject({ smog: 0, ozone: 100 })
  expect(atmosphere({ ...p, catalyst: 0 }).ozone).toBe(100)
  expect(atmosphere({ ...p, voc: 0 }).smog).toBe(0)
  expect(atmosphere(p, 24).ozone).toBeLessThan(r.ozone)
})
it('combines gas transmissions, with diminishing changes at higher optical depth', () => {
  const p = { mixture: 1, carbon: 0, methane: 0, vapour: 0, albedo: 30, solar: 1360 }
  expect(climate(p).back).toBe(0)
  const a = climate({ ...p, carbon: 1 }),
    b = climate({ ...p, carbon: 1, methane: 0.5, vapour: 0.5 })
  expect(b.window / b.surface).toBeCloseTo(Math.exp(-2), 10)
  expect(b.kelvin - a.kelvin).toBeLessThan(a.kelvin - climate(p).kelvin)
})
