import { it, expect } from 'vitest'
import { transition } from './model'
it('reverses the atomic energy change without changing photon energy', () => {
  const a = transition(3, 2),
    b = transition(2, 3)
  expect(a.change / 1e-19).toBeCloseTo(-3.028, 3)
  expect(a.wavelength).toBeCloseTo(656.92, 2)
  expect(b.change).toBe(-a.change)
  expect(b.photon).toBe(a.photon)
  expect(b.wavelength).toBe(a.wavelength)
  expect(b.direction).toBe('Absorption')
})
it('labels nonvisible lines and rejects invalid levels', () => {
  expect(transition(2, 1).region).toBe('Ultraviolet')
  expect(transition(4, 3).region).toBe('Infrared')
  expect(transition(3, 3)).toMatchObject({ photon: null, wavelength: null, change: 0 })
  expect(() => transition(2.5, 2)).toThrow()
})
