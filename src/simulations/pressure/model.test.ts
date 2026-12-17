import { it, expect } from 'vitest'
import { pressure } from './model'
const p = { density: 850, gravity: 9.81, atmosphere: 96000, level: 0.55 }
it('ACT-17 measures pressure relative to the open arm', () => {
  expect(pressure(p).absolute).toBeCloseTo(100586.175, 8)
  expect(pressure(p).gauge).toBeCloseTo(4586.175, 8)
  expect(pressure({ ...p, level: -0.55 }).absolute).toBeCloseTo(91413.825, 8)
  expect(pressure({ ...p, level: 0 })).toEqual({ absolute: 96000, gauge: 0 })
  expect(() => pressure({ ...p, density: 0 })).toThrow()
})
