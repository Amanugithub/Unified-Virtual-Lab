import type { Measurement } from './model'
export type Camera = { cx: number; cy: number; span: number }
export function fit({ a, b, ya, yb }: Measurement, aspect: number, close = false): Camera {
  const ys = [ya, yb].filter((y) => Number.isFinite(y) && Math.abs(y) <= 1e10)
  const xs = [a, b]
  if (!close || !ys.length) {
    xs.push(0)
    ys.push(0)
  }
  const lo = Math.min(...ys),
    hi = Math.max(...ys)
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const span = Math.max((hi - lo) * 1.55, ((Math.max(...xs) - Math.min(...xs)) * 1.55) / aspect)
  if (close) return { cx, cy: (hi + lo) / 2, span: Math.max(0.0005, span) }
  if (span <= 7 && Math.abs(a) < 2.5 * aspect && Math.abs(b) < 2.5 * aspect) {
    return {
      cx: 0,
      cy: lo >= 0 ? 1.4 : hi <= 0 ? -1.4 : (hi + lo) / 2,
      span: Math.max(7, Math.max(hi, -lo) * 1.65),
    }
  }
  return { cx, cy: (hi + lo) / 2, span: Math.max(7, span) }
}
export { ticks, clamp } from '../../framework/viewport'
