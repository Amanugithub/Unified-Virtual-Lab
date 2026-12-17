import type { Inputs } from '../../framework/contracts'
export const waterHeat = 4186
export function infer(sample: number, water: number, hot: number, cold: number, final: number) {
  if (sample <= 0 || water <= 0) throw RangeError('Mass must be positive')
  return hot === final ? null : (water * waterHeat * (final - cold)) / (sample * (hot - final))
}
// Calibrate the mystery sample from Example 5.7 without rounding its heat capacity.
const capacities = [infer(0.05, 0.4, 200, 20, 22.4)!, 390, 900]
export function mix({ sample, water, hot, cold, material }: Inputs) {
  if (sample <= 0 || water <= 0) throw RangeError('Mass must be positive')
  const a = sample * capacities[material],
    b = water * waterHeat
  // Cancel the common temperature difference before dividing. Even a tiny
  // nonzero difference can disappear when the rise is added to the baseline.
  const delta = hot - cold
  const riseFraction = a / (a + b)
  const dropFraction = b / (a + b)
  const heatPerDegree = b * riseFraction
  return {
    final: cold + delta * riseFraction,
    heat: delta * heatPerDegree,
    capacity: delta === 0 ? null : heatPerDegree / (sample * dropFraction),
  }
}
