import { determinant } from './matrices'
import type { Inputs } from '../../framework/contracts'
import type { Point } from '../../framework/Chart'
export function transform({ kind, x, y, angle, dx, dy }: Inputs) {
  const a = (angle * Math.PI) / 180
  const c = Math.cos(a),
    s = Math.sin(a)
  const points: Point[] = [
    [x, y],
    [x + 3, y],
    [x, y + 2],
  ]
  const image = points.map(([u, v]): Point =>
    kind === 0
      ? [u + dx, v + dy]
      : kind === 1
        ? [-u, v]
        : kind === 2
          ? [u, -v]
          : ([u * c - v * s, u * s + v * c].map((n) => +n.toFixed(12)) as Point),
  )
  return { points, image, reversed: kind === 1 || kind === 2 }
}
export function matrix({ a, b, c, d, x, y }: Inputs) {
  const det = determinant([
    [a, b],
    [c, d],
  ])
  return {
    det,
    output: [a * x + b * y, c * x + d * y] as Point,
    inverse: det ? [d, -b, -c, a].map((v) => v / det) : null,
  }
}
export function intersect({ m, n, b, d }: Inputs) {
  if (m === n) return { solutions: b === d ? 'Infinite' : 'None', point: null }
  const x = (d - b) / (m - n)
  return { solutions: 'One', point: [x, m * x + b] as Point }
}
