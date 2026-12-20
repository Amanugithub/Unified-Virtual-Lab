import type { Point } from '../../framework/Chart'
import type { Inputs } from '../../framework/contracts'
export function probe({ family, h, k, x }: Inputs) {
  const u = x - h
  switch (family) {
    case 0:
      return Math.abs(u) + k
    case 1:
      return Math.floor(u) + k
    case 2:
      return u === 0 ? null : 1 / u + k
    default:
      return u === 0 ? null : u + 2 + k
  }
}
export function graph(p: Inputs, left = -7, right = 7) {
  const { family, h, k } = p
  const lo = Math.min(Math.floor(left), h - 1),
    hi = Math.max(Math.ceil(right), h + 1)
  const segments: Point[][] = [],
    open: Point[] = [],
    closed: Point[] = []
  const at = (x: number): Point => [x, probe({ ...p, x })!]
  if (family === 0) segments.push([at(lo), at(h), at(hi)])
  if (family === 1)
    for (let x = Math.floor(left); x < right; x++) {
      const left = at(x),
        right: Point = [x + 1, left[1]]
      segments.push([left, right])
      open.push(right)
      closed.push(left)
    }
  if (family === 2)
    for (const sign of [-1, 1]) {
      // Sample at geometrically spaced distances near the pole. Never evaluate its excluded point.
      segments.push(
        Array.from({ length: 161 }, (_, i) =>
          at(
            h +
              sign * Math.pow(sign > 0 ? hi - h : h - lo, 1 - i / 160) * Math.pow(0.0001, i / 160),
          ),
        ),
      )
    }
  if (family === 3) {
    const hole: Point = [h, 2 + k]
    segments.push([at(lo), hole], [hole, at(hi)])
    open.push(hole)
  }
  return { segments, open, closed }
}
