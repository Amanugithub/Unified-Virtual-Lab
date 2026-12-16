import { it, expect } from 'vitest'
import { flight, high, low, horizontal } from './model'
it('reproduces the rounded textbook components at 1.6 s', () => {
  const f = flight(high)
  expect([f.vx, f.vy0]).toEqual([15, 20])
  const s = f.sample(1.6)
  expect(s.x).toBe(24)
  expect(s.dy).toBeCloseTo(19.2, 10)
  expect(s.vy).toBe(4)
  expect(f.sample(f.peakTime).vy).toBe(0)
})
it('keeps range but changes peak and flight time for exchanged components', () => {
  expect(flight(high)).toMatchObject({ range: 60, duration: 4, peak: 20 })
  expect(flight(low)).toMatchObject({ vx: 20, vy0: 15, range: 60, duration: 3, peak: 11.25 })
})
it('uses the ground crossing from a raised platform and clamps after contact', () => {
  const f = flight(horizontal)
  expect(f.duration).toBe(1)
  expect(f.sample(9)).toEqual({ t: 1, x: 25, y: 0, dy: -5, vx: 25, vy: -10 })
  expect(flight({ ...horizontal, height: 0 }).duration).toBe(0)
  expect(flight({ ...high, angle: 90 }).range).toBe(0)
  expect(() => flight({ ...high, gravity: 0 })).toThrow()
})
it('samples the same oblique path at shared times at 30 and 60 Hz', () => {
  const f = flight({ angle: 30, height: 5, speed: 20, gravity: 9.8 })
  for (const hz of [30, 60])
    for (let i = 0; i <= hz * 2; i++) {
      const t = i / hz,
        s = f.sample(t)
      expect(s.x).toBeCloseTo(10 * Math.sqrt(3) * t, 10)
      expect(s.y).toBeCloseTo(5 + 10 * t - 4.9 * t * t, 10)
    }
})
