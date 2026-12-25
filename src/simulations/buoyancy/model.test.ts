import { it, expect } from 'vitest'
import { balance, inferDensity } from './model'
const p = { mass: 2, volume: 0.001, density: 1000, gravity: 9.8, mode: 1 }
it('balances weight, tension and downward restraint at intermediate depths', () => {
  const half = balance({ ...p, mode: 3, immersion: 50 })
  expect(half.buoyancy).toBeCloseTo(4.9, 10)
  expect(half.tension).toBeCloseTo(14.7, 10)
  const held = balance({ ...p, mass: 0.25, mode: 3, immersion: 50 })
  expect(held.tension).toBe(0)
  expect(held.restraint).toBeCloseTo(2.45, 10)
  expect(held.inferred).toBeNull()
})
it('loses the weight of displaced water and infers coin density', () => {
  expect(balance({ ...p, mode: 0 }).tension).toBeCloseTo(19.6, 10)
  expect(balance(p)).toMatchObject({ tension: 9.8, buoyancy: 9.8 })
  expect(inferDensity(8.63, 7.8, 1)).toBeCloseTo(10.4, 2)
  const coin = balance({ ...p, mass: 0.00863, volume: 0.00000083 })
  expect(coin.apparent! * 1000).toBeCloseTo(7.8, 9)
  expect(coin.inferred! / 1000).toBeCloseTo(10.4, 2)
})
it('distinguishes a slack string, floating, neutral and sinking', () => {
  expect(balance({ ...p, mass: 0.5 })).toMatchObject({ tension: 0, inferred: null })
  expect(balance({ ...p, mass: 0.5, mode: 2 })).toMatchObject({
    fraction: 0.5,
    tension: null,
    buoyancy: 4.9,
  })
  expect(balance({ ...p, mass: 1, mode: 2 }).status).toBe('Neutral')
  expect(balance({ ...p, mode: 2 }).status).toBe('Sinking')
  expect(() => balance({ ...p, volume: 0 })).toThrow()
})

it.each([
  [0.09, 0.0001],
  [0.117, 0.00013],
])('keeps decimal mass %d kg neutral on both supports', (mass, volume) => {
  const body = { ...p, mass, volume, density: 900 }
  expect(balance(body)).toMatchObject({ status: 'Neutral · slack', tension: 0, inferred: null })
  const free = { ...body, mode: 2 }
  expect(balance(free)).toMatchObject({ status: 'Neutral', fraction: 1 })
  expect(balance({ ...free, mass: mass - 1e-12 }).status).toBe('Floating')
  expect(balance({ ...free, mass: mass + 1e-12 }).status).toBe('Sinking')
})
