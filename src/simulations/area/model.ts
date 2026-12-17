import type { Inputs } from '../../framework/contracts'
export const curves = ['Square', 'Negative square', 'Square minus one']
export const rules = ['Midpoint', 'Left endpoint', 'Right endpoint']
export function integrate({ a, b, curve, count, rule }: Inputs) {
  if (
    !curves[curve] ||
    !rules[rule] ||
    ![a, b].every(Number.isFinite) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 64
  )
    throw RangeError('Invalid interval or partition')
  const sign = curve === 1 ? -1 : 1
  const offset = curve === 2 ? 1 : 0
  const f = (x: number) => sign * x * x - offset
  // Factored difference of primitives avoids subtracting nearly equal cubes.
  const exact = (l: number, r: number) => (r - l) * ((sign * (l * l + l * r + r * r)) / 3 - offset)
  const lo = Math.min(a, b),
    hi = Math.max(a, b)
  const cuts = [lo, ...(curve === 2 ? [-1, 1] : [0]).filter((x) => lo < x && x < hi), hi]
  const area = cuts.slice(1).reduce((total, r, i) => total + Math.abs(exact(cuts[i], r)), 0)
  const integral = exact(a, b)
  const width = (hi - lo) / count
  const boxes = Array.from({ length: a === b ? 0 : count }, (_, i) => {
    const left = lo + i * width
    const x = left + [0.5, 0, 1][rule] * width
    return { left, x, height: f(x) }
  })
  const sum = Math.sign(b - a) * width * boxes.reduce((s, box) => s + box.height, 0)
  return { integral, area, width, boxes, sum, error: Math.abs(sum - integral), f, cuts }
}
