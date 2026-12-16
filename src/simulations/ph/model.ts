export const indicators = [
  ['Methyl violet', 0, 1.6, 'Yellow', 'Violet'],
  ['Methyl orange', 3.2, 4.4, 'Red', 'Yellow'],
  ['Bromcresol green', 3.8, 5.4, 'Yellow', 'Blue'],
  ['Methyl red', 4.8, 6, 'Red', 'Yellow'],
  ['Litmus', 5, 8, 'Red', 'Blue'],
  ['Phenolphthalein', 8.2, 10, 'Colourless', 'Pink'],
] as const
export function waterConstant(temperature: number) {
  if (temperature === 25) return 1e-14
  if (temperature === 37) return 2.5e-14
  throw RangeError('Unsupported temperature')
}
export function solution(h: number, temperature: number) {
  if (!Number.isFinite(h) || h <= 0) throw RangeError('Hydronium must be positive')
  const kw = waterConstant(temperature)
  const ph = -Math.log10(h)
  const neutral = Math.sqrt(kw)
  const kind =
    Math.abs(h - neutral) <= Number.EPSILON * neutral ? 'Neutral' : h > neutral ? 'Acidic' : 'Basic'
  const bands =
    temperature === 25
      ? indicators.map(([name, low, high, start, end]) => ({
          name,
          low,
          high,
          start,
          end,
          result: ph < low ? start : ph > high ? end : 'Transition',
        }))
      : []
  return {
    ph,
    kw,
    neutralPH: -Math.log10(neutral),
    oh: kw / h,
    poh: -Math.log10(kw / h),
    kind,
    bands,
  }
}
