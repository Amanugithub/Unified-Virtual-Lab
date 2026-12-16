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
