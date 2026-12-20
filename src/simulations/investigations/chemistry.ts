export const light = 106.90509,
  heavy = 108.90476
export const average = (share: number, lo = light, hi = heavy) =>
  (lo * share) / 100 + hi * (1 - share / 100)
export const abundance = (mean: number, lo = light, hi = heavy) => (100 * (hi - mean)) / (hi - lo)
export function ionisation(c: number, k: number, base: number) {
  const x = (2 * k * c) / (k + Math.sqrt(k * k + 4 * k * c))
  const percent = (100 * x) / c
  const ph = base ? 14 + Math.log10(x) : -Math.log10(x)
  return { x, percent, ph, estimate: Math.sqrt(k * c) }
}
export function titrate(acid: number, volume: number, base: number, added: number) {
  const eq = (acid * volume) / base
  const net = acid * volume - base * added
  const excess = Math.abs(net) < 1e-12 ? 0 : net / (volume + added)
  // Use the major ion for a stable quadratic at either side of equivalence.
  const major = (Math.abs(excess) + Math.hypot(excess, 2e-7)) / 2
  const ph = excess < 0 ? 14 + Math.log10(major) : -Math.log10(major)
  return { ph, eq, phase: excess > 0 ? 'Acid excess' : excess < 0 ? 'Base excess' : 'Equivalent' }
}
