import type { V } from './Rotate'
export function allowed(n: number, l: number, m: number) {
  return [n, l, m].every(Number.isInteger) && l >= 0 && l < n && Math.abs(m) <= l
}
export const shapes = [['s'], ['pᵧ', 'pᶻ', 'pₓ'], ['dₓᵧ', 'dᵧᶻ', 'dᶻ²', 'dₓᶻ', 'dₓ²₋ᵧ²']]
// Deterministic inverse sampling of a hydrogenic radial distribution and real spherical harmonics.
export function cloud(n: number, l: number, m: number) {
  if (!allowed(n, l, m) || l > 2 || n > 4) return []
  const radial: number[] = []
  const signs: number[] = []
  let total = 0
  for (let i = 0; i < 400; i++) {
    const r = (i + 0.5) * 0.06
    let lag = 1,
      prev = 0
    for (let j = 1; j <= n - l - 1; j++) {
      const next = ((2 * j + 2 * l - r) * lag - (j + 2 * l) * prev) / j
      prev = lag
      lag = next
    }
    signs.push(Math.sign(lag))
    total += Math.exp(-r) * r ** (2 * l + 2) * lag ** 2
    radial.push(total)
  }
  let seed = 99
  function sample() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const dots: { pos: V; phase: boolean }[] = []
  const extent = radial.findIndex((x) => x >= total * 0.993) + 1
  while (dots.length < 1000) {
    const z = 2 * sample() - 1,
      a = sample() * 2 * Math.PI,
      x = Math.sqrt(1 - z * z) * Math.cos(a),
      y = Math.sqrt(1 - z * z) * Math.sin(a)
    const amp = [
      [1],
      [y, z, x],
      [2 * x * y, 2 * y * z, (3 * z * z - 1) / 2, 2 * x * z, x * x - y * y],
    ][l][m + l]
    if (sample() > amp ** 2) continue
    const pick = sample() * total,
      index = radial.findIndex((v) => v >= pick)
    if (index >= extent) continue
    const r = ((index + 0.5) * 138) / extent
    dots.push({ pos: [r * x, r * y, r * z], phase: amp * signs[index] > 0 })
  }
  return dots
}

// Each of up to five slots stores occupancies as two bits, one per spin.
export function filling(l: number, mask: number) {
  const slots = 2 * l + 1
  const values = Array.from({ length: slots }, (_, i) => (mask >> (2 * i)) & 3)
  const paired = values.filter((v) => v === 3).length
  const single = values.filter((v) => v === 1 || v === 2)
  const electrons = paired * 2 + single.length
  const early = paired > 0 && values.includes(0)
  const parallel = new Set(single).size <= 1
  const ground = Array.from({ length: slots }, (_, i) =>
    i < electrons - slots ? 3 : i < electrons ? 1 : 0,
  ).reduce<number>((m, v, i) => m + (v << (2 * i)), 0)
  return { values, electrons, unpaired: single.length, ground, early, parallel }
}
