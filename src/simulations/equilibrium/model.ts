import type { Inputs, Intervention } from '../../framework/contracts'

type Segment = { start: number; a: number; b: number; factor: number }
function sample({ start, a, b, factor }: Segment, t: number) {
  const total = a + b
  const limit = (total * 2) / 3
  const B = b + (limit - b) * -Math.expm1(-3 * factor * (t - start))
  const A = total - B
  const forward = 2 * factor * A,
    reverse = factor * B
  return { t, A, B, forward, reverse, net: forward - reverse, total, limit, factor }
}
export const duration = (_: Inputs, events: readonly Intervention[] = []) =>
  5 + (events.at(-1)?.time ?? 0)
export function reaction({ a, b }: Inputs, events: readonly Intervention[] = []) {
  if (![a, b].every((x) => Number.isFinite(x) && x >= 0))
    throw RangeError('Nonnegative concentrations required')
  const segments: Segment[] = [{ start: 0, a, b, factor: 1 }]
  for (const { time, kind, value } of events) {
    const last = segments[segments.length - 1]
    if (
      !Number.isFinite(time) ||
      time < last.start ||
      !Number.isFinite(value) ||
      value <= 0 ||
      !['dose', 'scale'].includes(kind)
    )
      throw RangeError('Invalid intervention')
    const before = sample(last, time)
    segments.push({
      start: time,
      a: before.A + (kind === 'dose' ? value : 0),
      b: before.B,
      factor: kind === 'scale' ? value : last.factor,
    })
  }
  function at(t: number) {
    if (!Number.isFinite(t) || t < 0) throw RangeError('Invalid time')
    let i = segments.length - 1
    while (segments[i].start > t) i--
    return sample(segments[i], t)
  }
  // Retain both endpoints at a discontinuity, including simultaneous changes.
  function trace(end: number) {
    return segments.flatMap((s, i) => {
      const stop = segments[i + 1]?.start ?? end
      const n = Math.max(1, Math.ceil(Math.min(5, stop - s.start) * 25))
      return Array.from({ length: n + 1 }, (_, j) => sample(s, j === n ? stop : s.start + j / 25))
    })
  }
  return { at, trace }
}
