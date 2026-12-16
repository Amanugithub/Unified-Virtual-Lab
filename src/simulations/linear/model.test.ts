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
