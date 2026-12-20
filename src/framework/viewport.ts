import type { Point } from './Chart'
export type View = { u: number; v: number; size: number }
export const home: View = { u: 0.5, v: 0.5, size: 1 }
export const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(max, x))
export const span = ([a, b]: Point) => b - a
// Normalized coordinates let the data domain change independently of the camera.
export function navigate(view: View, factor: number, u: number, v: number, bounded: boolean): View {
  const size = clamp(view.size * factor, 1 / 64, bounded ? 1 : 8)
  const center = (a: number, focus: number) =>
    clamp(
      a + (view.size - size) * (focus - 0.5),
      bounded ? size / 2 : -32,
      bounded ? 1 - size / 2 : 33,
    )
  return { u: center(view.u, u), v: center(view.v, v), size }
}
export function windowRange(range: Point, center: number, size: number, discrete = false): Point {
  const width = span(range)
  if (size === 1 && center === 0.5) return range
  const length = discrete ? Math.max(1, Math.round(size * width)) : size * width
  const start = range[0] + center * width - length / 2
  const a = discrete ? clamp(Math.round(start), range[0], range[1] - length) : start
  return [a, a + length]
}
export function frame(values: number[], minimum = 6): Point {
  const lo = Math.min(0, ...values),
    hi = Math.max(0, ...values)
  const radius = Math.max(minimum / 2, (hi - lo) * 0.65)
  return [(hi + lo) / 2 - radius, (hi + lo) / 2 + radius]
}
export function ticks(low: number, high: number, pixels: number) {
  if (high <= low || pixels <= 0) return []
  const rough = ((high - low) * (high - low < 0.01 ? 76 : 56)) / pixels
  const unit = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 5, 10].find((n) => n * unit >= rough)! * unit
  const start = Math.ceil(low / step)
  return Array.from(
    { length: Math.max(0, Math.floor(high / step) - start + 1) },
    (_, i) => +((start + i) * step).toPrecision(10),
  )
}
