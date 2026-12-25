import type { Inputs } from '../../framework/contracts'
// Small angles, uniform crossed fields over 40 mm, then 60 mm of free drift.
// Positive E is upward and positive B points out of the screen.
export function cathode(p: Inputs) {
  const v = p.beam * 1e6,
    forcePerCharge = v * p.magnetic * 1e-3 - p.electric
  const curvature = (1.75882e11 * forcePerCharge) / (v * v)
  function height(mm: number) {
    const x = mm / 1000,
      s = Math.min(x, 0.04)
    return 1000 * curvature * s * (x - s / 2)
  }
  return { height, screen: height(100), balance: v * p.magnetic * 1e-3 }
}
export function fieldForSpot(p: Inputs, mm: number) {
  const zero = cathode({ ...p, electric: 0 }).screen
  const slope = cathode({ ...p, electric: 1000 }).screen - zero
  return (1000 * (mm - zero)) / slope
}
export function scatter(p: Inputs, b = p.impact) {
  const z = [79, 13, 47, 6][p.target],
    a = (1.44 * z) / p.energy,
    d = Math.hypot(a, b)
  function point(progress: number) {
    const u = (progress / 50 - 1) * Math.acosh((400 - a) / d),
      r = a + d * Math.cosh(u),
      s = b * Math.sinh(u)
    return [(-a * r + b * s) / d, (b * r + a * s) / d]
  }
  return { z, angle: (360 * Math.atan2(a, Math.abs(b))) / Math.PI, closest: a + d, point }
}
// Fraction of the gap travelled in a uniform opposing field. Normalize the
// time to arrival or to the round trip for electrons reflected by the field.
export function electronDistance(k: number, bias: number, t: number) {
  if (k <= 0) return 0
  if (bias >= k) return (4 * t * (1 - t) * k) / bias
  const finalRatio = Math.sqrt(1 - bias / k)
  return (2 * t - (1 - finalRatio) * t * t) / (1 + finalRatio)
}
export function photo(p: Inputs, wave = p.wave) {
  const photon = 1239.84 / wave,
    k = Math.max(0, photon - p.work)
  return {
    photon,
    k,
    cutoff: 1239.84 / p.work,
    emitted: p.flux > 0 && k > 0,
    collected: p.flux > 0 && k > p.bias,
  }
}
export function molecule(p: Inputs) {
  const target = 6 + 2 * p.atom - p.charge
  // Degenerate pi pairs fill with parallel spins before pairing.
  const order =
    p.atom < 3
      ? [0, 1, 2, 3, 4, 6, 5, 7, 8, 9, 10, 12, 11, 13, 14, 15]
      : [0, 1, 2, 3, 4, 5, 6, 8, 7, 9, 10, 12, 11, 13, 14, 15]
  const ground = order.slice(0, target).reduce((m, i) => m | (1 << i), 0),
    mask = p.manual ? p.mask : ground
  function counts(m: number) {
    const spins = Array.from({ length: 8 }, (_, i) => (m >> (2 * i)) & 3)
    const occupancy = spins.map((v) => (v === 3 ? 2 : v ? 1 : 0))
    const electrons = occupancy.reduce<number>((a, b) => a + b, 0),
      anti = occupancy[1] + occupancy[5] + occupancy[6] + occupancy[7]
    return {
      spins,
      electrons,
      anti,
      unpaired: occupancy.filter((v) => v === 1).length,
      bond: electrons / 2 - anti,
    }
  }
  const state = counts(mask),
    groups =
      p.atom < 3 ? [[0], [1], [2, 3], [4], [5, 6], [7]] : [[0], [1], [2], [3, 4], [5, 6], [7]]
  const valid =
    target <= 16 &&
    groups.every((indices) => {
      const a = indices.map((i) => state.spins[i])
      const total = (m: number) =>
        indices.reduce(
          (sum, i) => sum + Number(!!(m & (1 << (2 * i)))) + Number(!!(m & (2 << (2 * i)))),
          0,
        )
      return (
        total(mask) === total(ground) &&
        (indices.length === 1 || total(mask) !== 2 || (a[0] === a[1] && a[0] !== 3))
      )
    })
  return { ...state, mask, ground, target, valid, groups }
}
// Illustrative paths in the liquid. Reflect at the walls, with speed scaled by sqrt(T).
export function particle(i: number, time: number, temp: number) {
  const t = time * Math.sqrt(temp / 300)
  function reflect(x: number, length: number) {
    return length - Math.abs((((x % (2 * length)) + 2 * length) % (2 * length)) - length)
  }
  const angle = i * 2.39996 + 0.4,
    speed = 22 + (i % 11)
  return [
    34 + reflect(i * 71 + Math.cos(angle) * speed * t, 372),
    25 + reflect(i * 137 + Math.sin(angle) * speed * t, 150),
  ]
}
export function reaction(p: Inputs, time = p.time) {
  const barrier = p.cat ? 36 : 40,
    k = 0.05 * p.area * Math.exp((40 / 300 - barrier / p.temp) / 0.008314),
    remaining = p.initial * Math.exp(-time * k)
  return {
    barrier,
    k,
    remaining,
    product: p.initial - remaining,
    half: Math.LN2 / k,
    rate: p.initial * k,
  }
}
// Solve electroneutrality in log concentration to avoid cancellation near neutral pH.
export function buffer(p: Inputs, dose = p.dose) {
  const total = p.acid + p.salt,
    base = (ph: number) => total / (1 + 10 ** (p.pka - ph))
  let lo = 0,
    hi = 14
  for (let i = 0; i < 54; i++) {
    const ph = (lo + hi) / 2
    if (1000 * (10 ** -ph - 10 ** (ph - 14)) + p.salt + dose > base(ph)) lo = ph
    else hi = ph
  }
  return { ph: lo, base: base(lo), acid: total - base(lo) }
}
