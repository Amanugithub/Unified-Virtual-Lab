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

// Standard-volume model of an illustrative exothermic dimerisation.
// Kc is expressed numerically with concentrations in mol/L.
export function dimer(volume: number, temperature: number, dose: number) {
  const k = Math.exp((24000 / 8.314) * (1 / temperature - 1 / 300))
  const a = (1 + dose) / volume,
    b = 1 / volume,
    q = b / (a * a)
  const units = a + 2 * b
  const free = (2 * units) / (1 + Math.sqrt(1 + 8 * k * units))
  const paired = k * free * free
  return {
    a,
    b,
    k,
    q,
    free,
    paired,
    pressure: 8.314 * temperature * (free + paired),
    before: 8.314 * temperature * (a + b),
    direction: Math.abs(q - k) < 1e-10 ? 'Balanced' : q < k ? 'Toward dimer' : 'Toward monomer',
  }
}
export const samples = [0.128, 0.074, 0.163]
export function assay(sample: number, delivered: number, guess: number) {
  const acid = samples[sample]
  const { ph, eq } = titrate(acid, 10, 0.1, delivered)
  const inferred = (0.1 * delivered) / 10
  const close = Math.abs(delivered - eq) <= 0.10000001
  const correct = guess > 0 && Math.abs(guess - inferred) <= 0.00100001
  return { ph, eq, inferred, close, correct }
}
