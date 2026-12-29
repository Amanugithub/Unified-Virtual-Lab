import { expect, it } from 'vitest'
import { products, column, gravity, rotation, vessel } from './models'
it('preserves area under tilt and reverses the normal with the product order', () => {
  const p = { a: 3, b: 4, angle: 90, tilt: 90, order: 0 },
    r = products(p)
  expect(r.dot).toBe(0)
  expect(r.cross[1]).toBe(-12)
  expect(products({ ...p, order: 1 }).cross[1]).toBe(12)
  expect(products(p, 180)).toMatchObject({ dot: -12, area: 0 })
  for (const tilt of [-120, 0, 30, 170]) {
    const { b, cross, dot, area } = products({ ...p, tilt }, 135)
    expect(cross.reduce((s, u, i) => s + u * b[i], 0)).toBeCloseTo(0, 10)
    expect(dot ** 2 + area ** 2).toBeCloseTo(144, 10)
  }
})
it('tracks signed rotation through rest without losing accumulated displacement', () => {
  const p = { speed: -2, accel: 1, radius: 3, time: 2 }
  expect(rotation(p)).toMatchObject({ omega: 0, arc: -6, velocity: 0, inward: 0, tangent: 3 })
  expect(rotation(p, 4)).toMatchObject({ angle: 0, velocity: 6, inward: 12 })
})
it('separates the field from weight and uses centre distance', () => {
  const p = { body: 60, mass: 1, radius: 1, height: 1 }
  expect(gravity(p)).toEqual({ g: 9.81 / 4, weight: 60 * (9.81 / 4) })
  expect(gravity({ ...p, body: 20, mass: 4, radius: 2 }, 0).g).toBe(9.81)
})
it('integrates layer pressures and displacement across both interfaces and the floor', () => {
  const col = (density: number) => column({ oil: 16, water: 16, brine: 16, density })
  expect(col(400).bottom).toBeCloseTo(4)
  expect(col(900).bottom).toBeCloseTo(20)
  expect(col(1000).bottom).toBeCloseTo(24)
  expect(col(1100).bottom).toBeCloseTo(36)
  expect(col(1300).grounded).toBe(true)
  expect(col(1300).pressure(48)).toBeCloseTo(4.7088)
  expect(col(400).pressure(16)).toBeCloseTo(1.25568)
  expect(column({ oil: 0, water: 24, brine: 0, density: 500 }).submerged).toBeCloseTo(50)
})
it('uses absolute pressures and distinguishes venting from a permanent opening', () => {
  const p = { start: 50, temp: 600, limit: 125, device: 1 }
  expect(vessel(p, 449).activated).toBe(false)
  expect(vessel(p, 450)).toMatchObject({ activated: true, lost: 0 })
  expect(vessel(p)).toMatchObject({ sealed: 200, gauge: 125, lost: 25 })
  expect(vessel({ ...p, device: 2 }).gauge).toBe(0)
  expect(vessel({ ...p, device: 0 }).gauge).toBe(200)
})
