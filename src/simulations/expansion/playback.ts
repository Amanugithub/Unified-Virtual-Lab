export type Timing = 'linear' | 'ramp' | 'cone'
// Convert the displayed coordinate to elapsed playback fraction and back.
// A slide from rest has s ∝ t². The filled volume in a cone is proportional to h³.
export function timeFraction(value: number, start: number, end: number, timing: Timing) {
  const f = Math.max(0, Math.min(1, (value - start) / (end - start)))
  if (timing === 'ramp') return Math.sqrt(f)
  if (timing === 'cone') return (value ** 3 - start ** 3) / (end ** 3 - start ** 3)
  return f
}
export function coordinate(f: number, start: number, end: number, timing: Timing) {
  if (f <= 0) return start
  if (f >= 1) return end
  if (timing === 'cone') return Math.cbrt(start ** 3 + f * (end ** 3 - start ** 3))
  return start + (end - start) * (timing === 'ramp' ? f * f : f)
}
