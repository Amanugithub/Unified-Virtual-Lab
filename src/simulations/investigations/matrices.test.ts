import { expect, it } from 'vitest'
import {
  calculate,
  applyMove,
  cofactor,
  determinant,
  eliminate,
  multiply,
  transpose,
} from './matrices'

it('supports rectangular products and distinguishes the order of factors', () => {
  const a = [
      [1, 2, 3],
      [4, 5, 6],
    ],
    b = [
      [2, 0],
      [1, 2],
      [0, 1],
    ]
  expect(multiply(a, b)).toEqual([
    [4, 7],
    [13, 16],
  ])
  expect(multiply(b, a)).toEqual([
    [2, 4, 6],
    [9, 12, 15],
    [4, 5, 6],
  ])
  expect(transpose(transpose(a))).toEqual(a)
  expect(calculate(a, a, 'Subtract', 0)).toEqual([
    [0, 0, 0],
    [0, 0, 0],
  ])
  expect(calculate(a, a, 'Add', 0)).toEqual(calculate(a, b, 'Scale', 2))
})
it('checks a cofactor expansion, singular decimals and inverse products', () => {
  const a = [
    [1, 2, 1],
    [0, 1, 0],
    [3, -1, 5],
  ]
  expect(cofactor(a, 0, 1)).toBeCloseTo(0, 12)
  expect(cofactor(a, 2, 0)).toEqual(-1)
  expect(determinant(a)).toBe(2)
  expect(multiply(a, calculate(a, [], 'Inverse', 1)!)).toEqual([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ])
  expect(
    calculate(
      [
        [0.1, 0.3],
        [0.3, 0.9],
      ],
      [],
      'Inverse',
      1,
    ),
  ).toBeNull()
})
it('distinguishes one, none and infinitely many solutions using the augmented matrix', () => {
  const a = [
      [1, 1, 1],
      [2, -1, 1],
      [1, 2, -1],
    ],
    b = [[6], [3], [2]]
  expect(calculate(a, b, 'Solve system', 1)).toEqual([[1], [2], [3]])
  const reduced = eliminate(a, b)
  expect(reduced.status).toBe('Unique solution')
  reduced.steps.at(-1)!.m.forEach((row, i) => expect(row.at(-1)).toBeCloseTo(i + 1, 10))
  expect(
    eliminate(
      [
        [0, 1],
        [1, 2],
      ],
      [[2], [5]],
    ).steps[1].label,
  ).toContain('↔')
  expect(
    eliminate(
      [
        [1, 2],
        [2, 4],
      ],
      [[2], [5]],
    ).status,
  ).toBe('No solution')
  expect(
    eliminate(
      [
        [1, 2],
        [2, 4],
      ],
      [[2], [4]],
    ).status,
  ).toBe('Infinitely many solutions')
})
it('applies reversible row steps without editing the starting matrix', () => {
  const m = [
    [1, 2, 1, 0],
    [3, 4, 0, 1],
  ]
  const next = applyMove(m, { kind: 'Add multiple', target: 1, source: 0, factor: -3 })
  expect(next[1]).toEqual([0, -2, -3, 1])
  expect(m[1]).toEqual([3, 4, 0, 1])
  expect(applyMove(next, { kind: 'Multiply row', target: 1, source: 0, factor: -0.5 })[1]).toEqual([
    -0, 1, 1.5, -0.5,
  ])
})
