import type { Point } from '../../framework/Chart'
import type { Inputs } from '../../framework/contracts'
export type Bound = [number, number, number]
const value = ([a, b]: Bound, [x, y]: Point) => a * x + b * y
// Only small integer coefficients are admitted. Distinct rational vertices are
// separated by far more than this rounding allowance.
const eps = 1e-9
export function solve({
  a,
  b,
  c,
  d,
  e,
  f,
  u,
  v,
  g = 0,
  h = 0,
  k = 0,
  third = 0,
  firstSign = 0,
  secondSign = 0,
  minimize = 0,
}: Inputs) {
  const constraints: Bound[] = [
    firstSign % 2 ? [-a, -b, -c] : [a, b, c],
    secondSign % 2 ? [-d, -e, -f] : [d, e, f],
  ]
  if (third) constraints.push(third % 2 ? [g, h, k] : [-g, -h, -k])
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
  const strict = [firstSign >= 2, secondSign >= 2, third >= 3]
  const included = (point: Point) =>
    constraints.every((row, i) => !strict[i] || value(row, point) < row[2] - eps)
  // Work on the closed relaxation. The average of all vertices plus a positive
  // combination of its rays lies off every strict boundary unless the entire
  // face lies on one of them. Apply the same test to the optimizing face.
  function interior(points: Point[], directions: Point[]): Point | null {
    if (!points.length) return null
    const sample: Point = [0, 0]
    for (const [x, y] of points) {
      sample[0] += x / points.length
      sample[1] += y / points.length
    }
    for (const [x, y] of directions) {
      sample[0] += x
      sample[1] += y
    }
    return included(sample) ? sample : null
  }
  const feasible = !!interior(vertices, rays)
  const unbounded = feasible && rays.some((r) => (minimize ? -1 : 1) * score(r) > 0)
  const limit =
    feasible && !unbounded ? (minimize ? Math.min : Math.max)(...vertices.map(score)) : null
  const face = limit === null ? [] : vertices.filter((p) => Math.abs(score(p) - limit) < eps)
  const flat = rays.filter((r) => score(r) === 0)
  const witness = interior(face, flat)
  const best = witness ? limit : null
  const optimal = face.filter(included)
  const status = !feasible
    ? 'Infeasible'
    : unbounded
      ? 'Unbounded objective'
      : !witness
        ? minimize
          ? 'Unattained infimum'
          : 'Unattained supremum'
        : !u && !v
          ? 'Constant objective'
          : face.length > 1
            ? 'Optimal edge'
            : flat.length
              ? 'Optimal ray'
              : minimize
                ? 'Unique minimum'
                : 'Unique maximum'
  return {
    constraints,
    vertices,
    optimal,
    status,
    best,
    flat,
    face,
    limit,
    included,
    witness,
    strict,
  }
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
