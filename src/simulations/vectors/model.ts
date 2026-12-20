import type { Point } from '../../framework/Chart'
import type { Inputs } from '../../framework/contracts'
export function magnitude([x, y]: Point) {
  return {
    length: Math.hypot(x, y),
    direction: x === 0 && y === 0 ? null : ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
  }
}
export function addition({ ax, ay, bx, by, order }: Inputs) {
  const a: Point = [ax, ay],
    b: Point = [bx, by],
    sum: Point = [ax + bx, ay + by]
  return { a, b, sum, first: order ? b : a, second: order ? a : b, ...magnitude(sum) }
}

export function compareVectors(a: Point, b: Point) {
  const dot = a[0] * b[0] + a[1] * b[1]
  const cross = a[0] * b[1] - a[1] * b[0]
  const square = a[0] ** 2 + a[1] ** 2
  const foot: Point | null = square ? [(a[0] * dot) / square, (a[1] * dot) / square] : null
  const angle = dot || cross ? (Math.atan2(Math.abs(cross), dot) * 180) / Math.PI : null
  return { dot, angle, foot }
}
