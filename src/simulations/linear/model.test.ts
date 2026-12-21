import { it, expect } from 'vitest'
import { solve, clip } from './model'
const p = { a: 1, b: 2, c: 4, d: 1, e: -1, f: 1, u: 1, v: 1 }
it('finds the active constraints before and after moving the first limit', () => {
  expect(solve(p)).toMatchObject({ best: 3, optimal: [[2, 1]] })
  expect(solve({ ...p, c: 7 })).toMatchObject({ best: 5, optimal: [[3, 2]] })
})
it('separates an empty set, an optimal edge and improving or level rays', () => {
  expect(solve({ ...p, a: -1, b: 0, c: -2, e: 0 }).status).toBe('Infeasible')
  const quadrant = { ...p, a: 0, b: 0, d: 0, e: 0 }
  expect(solve(quadrant).status).toBe('Unbounded objective')
  expect(solve({ ...quadrant, u: -1, v: 0 }).status).toBe('Optimal ray')
  expect(solve({ ...quadrant, u: -1, v: -1 }).best).toEqual(0)
  const edge = solve({ ...quadrant, a: 1, b: 1, c: 1 })
  expect(edge.status).toBe('Optimal edge')
  expect(edge.optimal).toHaveLength(2)
  expect(edge.best).toBe(1)
  expect(
    clip(
      [
        [0, 0],
        [2, 0],
        [2, 2],
        [0, 2],
      ],
      [1, 1, 1],
    ),
  ).toEqual([
    [0, 0],
    [1, 0],
    [0, 1],
  ])
})
it('respects open edges and the three textbook problems in Exercise 4.7', () => {
  const a = solve({ ...p, a: 2, b: 3, c: 12, d: 2, e: 1, f: 8, secondSign: 2 })
  expect(a.best).toBeNull()
  expect(a.limit).toBeCloseTo(5, 10)
  expect(a.status).toBe('Unattained supremum')
  const b = solve({
    ...p,
    a: 2,
    b: 3,
    c: 24,
    f: 7,
    secondSign: 2,
    third: 1,
    g: 0,
    h: 1,
    k: 6,
    v: 3,
  })
  expect(b.best).toBe(21)
  const c = solve({
    ...p,
    a: 2,
    b: -1,
    c: -5,
    d: 3,
    e: 1,
    f: 3,
    firstSign: 1,
    secondSign: 1,
    third: 1,
    g: 2,
    h: -3,
    k: 12,
    minimize: 1,
    u: -40,
    v: 20,
  })
  expect(c.status).toBe('Unbounded objective')
})
it('finds an open optimal edge with no included corners and rejects empty strict sets', () => {
  const edge = solve({
    ...p,
    b: 1,
    c: 1,
    d: 1,
    e: 0,
    f: 0,
    secondSign: 3,
    third: 4,
    g: 0,
    h: 1,
    k: 0,
  })
  expect(edge.best).toBe(1)
  expect(edge.optimal).toEqual([])
  expect(edge.witness).toEqual([0.5, 0.5])
  expect(solve({ ...p, a: 1, b: 0, c: 0, firstSign: 2 }).status).toBe('Infeasible')
  expect(
    solve({ ...p, a: 1, b: 0, c: 0, firstSign: 3, d: 0, e: 0, f: 1, minimize: 1 }).status,
  ).toBe('Unattained infimum')
})
