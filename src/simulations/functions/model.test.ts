import { it, expect } from 'vitest'
import { probe, graph } from './model'
it('translates absolute value and includes only left step endpoints', () => {
  expect(probe({ family: 0, h: 2, k: 1, x: 2 })).toBe(1)
  const floor = { family: 1, h: 0, k: 0 }
  expect(probe({ ...floor, x: -1.2 })).toBe(-2)
  expect(probe({ ...floor, x: -1 })).toBe(-1)
  expect(graph(floor).open).toContainEqual([-1, -2])
  expect(graph(floor).closed).toContainEqual([-1, -1])
})
it('splits paths at holes and poles', () => {
  for (const p of [
    { family: 2, h: 2, k: 0 },
    { family: 3, h: 1, k: 0 },
  ]) {
    expect(probe({ ...p, x: p.h })).toBeNull()
    const { segments, open } = graph(p)
    expect(segments).toHaveLength(2)
    for (const segment of segments)
      expect(segment.every(([x]) => x <= p.h) || segment.every(([x]) => x >= p.h)).toBe(true)
    if (p.family === 3) expect(open).toEqual([[1, 2]])
    else expect(probe({ ...p, x: 1.5 })).toBe(-2)
  }
})
