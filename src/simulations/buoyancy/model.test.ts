import { it, expect } from 'vitest'
import { balance, inferDensity } from './model'
const p = { mass: 2, volume: 0.001, density: 1000, gravity: 9.8, mode: 1 }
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
