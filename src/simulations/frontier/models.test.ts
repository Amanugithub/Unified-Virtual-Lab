import { timeFraction, coordinate } from '../expansion/playback'
import { electronDistance, particle } from './chemistry'
import { expect, it } from 'vitest'
import { ramp, orbit, water, balance, transformer } from './physics'
import { cathode, fieldForSpot, scatter, photo, molecule, reaction, buffer } from './chemistry'
import { geometry, rational, differentiate, tank, cost } from './maths'
it('balances crossed fields, reverses deflection and inverts the screen coordinate', () => {
  const p = { beam: 10, magnetic: 0.05, electric: 500 }
  expect(cathode(p).screen).toBeCloseTo(0, 10)
  expect(cathode({ ...p, magnetic: 0 }).screen).toBeCloseTo(-2.814112, 6)
  const r = cathode({ ...p, electric: 0 })
  expect(r.screen).toBeCloseTo(2.814112, 6)
  expect(fieldForSpot(p, r.screen)).toBeCloseTo(0, 8)
})
it('plays the model from an arbitrary position without jumping', () => {
  for (const mode of ['linear', 'ramp', 'cone'] as const) {
    for (const x of [10, 16, 45, 100])
      expect(coordinate(timeFraction(x, 10, 100, mode), 10, 100, mode)).toBeCloseTo(x, 10)
  }
  expect(coordinate(0.5, 0, 100, 'ramp')).toBe(25)
  expect(coordinate(0.5, 0, 100, 'cone') ** 3).toBeCloseTo(500000, 6)
  expect(ramp({ mass: 1, length: 4.905, angle: 90, mu: 0, travel: 100 }).descentTime).toBeCloseTo(
    1,
    10,
  )
})
it('slows emitted electrons through the opposing field and reflects them at the stopping point', () => {
  expect(electronDistance(2, 0, 0.5)).toBe(0.5)
  expect(electronDistance(2, 1, 0.5)).toBeGreaterThan(0.5)
  expect(electronDistance(2, 1, 1)).toBeCloseTo(1, 10)
  expect(electronDistance(2, 4, 0.5)).toBeCloseTo(0.5, 10)
  expect(electronDistance(2, 4, 1)).toBe(0)
})
it('reflects particles inside the vessel without jumping across its walls', () => {
  for (let i = 0; i < 120; i++) {
    const [x, y] = particle(i, 50, 350),
      [u, v] = particle(i, 50.01, 350)
    expect(x >= 34 && x <= 406 && y >= 25 && y <= 175).toBe(true)
    expect(Math.hypot(x - u, y - v)).toBeLessThan(0.4)
  }
})
it('conserves energy including friction along the whole incline', () => {
  for (const travel of [0, 30, 100]) {
    const r = ramp({ mass: 2, length: 5, angle: 30, mu: 0.2, travel })
    expect(r.heat + r.potential + r.kinetic).toBeCloseTo(49.05, 10)
    expect(r.speed ** 2).toBeCloseTo(r.kinetic, 10)
  }
})
it('continues at tangent velocity after release', () => {
  const p = { radius: 2, speed: 4, phase: 90, release: 0 }
  expect(orbit(p).ac).toBe(8)
  const r = orbit({ ...p, release: 500 })
  expect(r.x).toBeCloseTo(-2, 10)
  expect(r.y).toBeCloseTo(2, 10)
  expect(r.ac).toBe(0)
})
it('accounts for sensible and latent heat', () => {
  for (const [heat, temp, liquid] of [
    [0, -20, 0],
    [209, 0, 0.5],
    [586, 50, 1],
    [1924, 100, 0.5],
    [3092, 120, 0],
  ]) {
    const r = water({ mass: 1, power: 500, heat })
    expect(r.temp).toBeCloseTo(temp, 9)
    expect(r.liquid).toBeCloseTo(liquid, 9)
    expect(r.seconds).toBe(2 * heat)
  }
})
it('recognizes tipping at the downhill edge', () => {
  const p = { width: 2, height: 1, tilt: 45, offset: 0 }
  expect(balance(p).state).toBe('At threshold')
  expect(balance({ ...p, offset: 10 }).state).toBe('Tips downhill')
})
it('conserves transformer power and leaves open-circuit voltage', () => {
  const p = { volts: 12, primary: 100, secondary: 200, load: 24, open: 0 }
  expect(transformer(p)).toMatchObject({ input: 2, i: 1, power: 24, v: 24 })
  expect(transformer({ ...p, open: 1 })).toMatchObject({ power: 0, v: 24 })
})
it('mirrors hyperbolic trajectories and reverses a direct encounter', () => {
  const p = { energy: 5, impact: 0, target: 0 }
  expect(scatter(p).angle).toBe(180)
  expect(scatter(p).closest).toBeCloseTo(45.504, 9)
  const r = scatter(p, 22.752)
  expect(r.angle).toBeCloseTo(90, 9)
  expect(Math.hypot(...r.point(50))).toBeCloseTo(r.closest, 9)
  expect(r.point(80)[1]).toBeCloseTo(-scatter(p, -22.752).point(80)[1], 9)
})
it('distinguishes emission from collection and intensity from energy', () => {
  const p = { wave: 400, work: 2.3, flux: 50, bias: 1 }
  expect(photo(p)).toMatchObject({ emitted: true, collected: false })
  expect(photo({ ...p, flux: 100 }).k).toBeCloseTo(0.7996, 9)
  expect(photo({ ...p, wave: 700 }).emitted).toBe(false)
})
it('checks degeneracy, spin and ion capacity', () => {
  const p = { charge: 0, atom: 3, manual: 0 }
  expect(molecule({ ...p, atom: 2 })).toMatchObject({ unpaired: 0, bond: 3 })
  const r = molecule(p)
  expect(r).toMatchObject({ unpaired: 2, bond: 2, valid: true })
  expect(molecule({ ...p, manual: 1, mask: r.mask ^ 3072 }).valid).toBe(false)
  expect(molecule({ ...p, atom: 5, charge: -1 }).valid).toBe(false)
})
it('halves concentration and preserves stoichiometric amount', () => {
  const p = { initial: 2, time: 0, area: 1, temp: 300, cat: 0 }
  const r = reaction(p, Math.log(2) * 20)
  expect(r.product).toBeCloseTo(1, 10)
  expect(r.product + r.remaining).toBe(2)
  expect(reaction({ ...p, cat: 1 }).half).toBeLessThan(r.half)
})
it('balances strong acid, water, buffer and excess hydroxide', () => {
  const p = { pka: 4.76, acid: 0, salt: 0, dose: 0 }
  expect(buffer(p).ph).toBeCloseTo(7, 10)
  expect(buffer(p, -10).ph).toBeCloseTo(2, 8)
  expect(buffer({ ...p, acid: 10, salt: 10 }).ph).toBeCloseTo(4.76, 2)
  expect(buffer({ ...p, acid: 10, salt: 10 }, 20).ph).toBeCloseTo(12, 5)
})
it('finds the tangent parameter and coordinates of a vertical line', () => {
  const r = geometry({ ax: 3, ay: -4, angle: 90, radius: 3 })
  expect(r.roots).toHaveLength(1)
  expect(r.roots[0]).toBeCloseTo(4, 10)
})
it('retains exclusions after repeated cancellation', () => {
  const r = rational({ a: -2, b: 3, c: 3 })
  expect(r.holes).toEqual([-2, 3])
  expect(r.original(3)).toBeNaN()
  expect(r.reduced(3)).toBe(1)
  expect(rational({ a: 3, b: 1, c: 3 }).holes).toEqual([])
})
it('matches the five analytic rules and rejects zero denominators', () => {
  const p = { x: 2, h: 0.0001, rule: 0 }
  ;[16, 8 / 9, 6, 5, 3].forEach((s, rule) => {
    const r = differentiate({ ...p, rule }, ['x^2', 'x+1'])
    expect(r.slope).toBeCloseTo(s, 10)
    expect(r.check).toBeCloseTo(s, 6)
  })
  expect(differentiate({ ...p, rule: 1 }, ['sin(x)', 'x-2']).slope).toBeNaN()
})
it('links cone rise to local cross section', () => {
  const p = { shape: 1, depth: 50, radius: 5, height: 20, flow: 25 }
  expect(tank(p).rise).toBe(4)
  expect(tank(p).volume).toBeCloseTo((62.5 * Math.PI) / 3, 9)
})
it('shares one fee and the original goods', () => {
  expect(cost({ price: 20, quantity: 5, fee: 60, people: 4 })).toEqual({
    total: 160,
    share: 40,
    unit: 32,
    kg: 1.25,
    percentage: 37.5,
  })
})
