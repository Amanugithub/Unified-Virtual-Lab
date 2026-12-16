import type { Point } from '../../framework/Chart'
import type { Inputs } from '../../framework/contracts'
export type Bound = [number, number, number]
const value = ([a, b]: Bound, [x, y]: Point) => a * x + b * y
// Only small integer coefficients are admitted. Distinct rational vertices are
// separated by far more than this rounding allowance.
const eps = 1e-9
export function solve({ a, b, c, d, e, f, u, v }: Inputs) {
  const constraints: Bound[] = [
    [a, b, c],
    [d, e, f],
  ]
  const bounds: Bound[] = [...constraints, [-1, 0, 0], [0, -1, 0]]
  const score = ([x, y]: Point) => u * x + v * y
  const vertices: Point[] = []
  for (const [i, [m, n, r]] of bounds.entries()) {
    for (const [j, k, s] of bounds.slice(i + 1)) {
      const det = m * k - j * n
      if (!det) continue
      const p: Point = [(r * k - s * n) / det, (m * s - j * r) / det]
      if (
        bounds.every((row) => value(row, p) <= row[2] + eps) &&
        !vertices.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < eps)
      )
        vertices.push(p)
    }
  }
  // A nonempty polyhedron in the nonnegative quadrant has a vertex.
  // Its extreme recession rays are parallel to a constraint or an axis.
  const rays = bounds
    .flatMap(([m, n]): Point[] => [
      [n, -m],
      [-n, m],
    ])
    .filter((p) => (p[0] || p[1]) && bounds.every((row) => value(row, p) <= 0))
  const unbounded = !!vertices.length && rays.some((r) => score(r) > 0)
  const best = vertices.length && !unbounded ? Math.max(...vertices.map(score)) : null
  const optimal = best === null ? [] : vertices.filter((p) => Math.abs(score(p) - best) < eps)
  const flat = rays.filter((r) => score(r) === 0)
  const status = !vertices.length
    ? 'Infeasible'
    : unbounded
      ? 'Unbounded objective'
      : !u && !v
        ? 'Constant objective'
        : optimal.length > 1
          ? 'Optimal edge'
          : flat.length
            ? 'Optimal ray'
            : 'Unique maximum'
  return { constraints, vertices, optimal, status, best, flat }
}

// Clip only the displayed polygons. The viewport never restricts the solver.
export function clip(polygon: Point[], bound: Bound) {
  const result: Point[] = []
  polygon.forEach((p, i) => {
    const q = polygon[(i + 1) % polygon.length]
    const start = value(bound, p) - bound[2],
      end = value(bound, q) - bound[2]
    const inside = start <= 0
    if (inside) result.push(p)
    if (inside !== end <= 0) {
      const t = start / (start - end)
      result.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  })
  return result
}
