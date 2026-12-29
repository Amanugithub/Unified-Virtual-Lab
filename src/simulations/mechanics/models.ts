import type { Inputs } from '../../framework/contracts'
export const rad = Math.PI / 180
export type Vec = [number, number, number]
export function products(p: Inputs, angle = p.angle) {
  const c = Math.cos(angle * rad),
    s = angle === 180 ? 0 : Math.sin(angle * rad)
  const k = p.a * p.b * s * (p.order ? -1 : 1)
  const u = Math.cos(p.tilt * rad),
    v = Math.sin(p.tilt * rad)
  const a: Vec = [p.a, 0, 0],
    b: Vec = [p.b * c, p.b * s * u, p.b * s * v],
    cross: Vec = [0, -k * v, k * u]
  return { a, b, cross, dot: angle === 90 ? 0 : p.a * p.b * c, area: Math.abs(k) }
}
export function rotation(p: Inputs, t = p.time) {
  const angle = p.speed * t + 0.5 * p.accel * t * t,
    omega = p.speed + p.accel * t
  return {
    angle,
    omega,
    arc: p.radius * angle,
    velocity: p.radius * omega,
    tangent: p.radius * p.accel,
    inward: p.radius * omega ** 2,
  }
}
// Radius and altitude are in units of one reference Earth radius, not planet radii.
export function gravity(p: Inputs, height = p.height) {
  const g = (9.81 * p.mass) / (p.radius + height) ** 2
  return { g, weight: p.body * g }
}
// Constant-area column. Vertical coordinate is depth in cm. A uniform
// 8 cm tall float displaces enough fluid to support its weight or settles.
export function column(p: Inputs) {
  const layers = [
    { name: 'Oil', density: 800, h: p.oil, color: '#dd9836' },
    { name: 'Water', density: 1000, h: p.water, color: '#368bc5' },
    { name: 'Brine', density: 1200, h: p.brine, color: '#7151af' },
  ].filter((l) => l.h)
  const total = layers.reduce((s, l) => s + l.h, 0)
  function sum(depth: number) {
    let value = 0
    for (const l of layers) {
      value += Math.min(l.h, Math.max(0, depth)) * l.density
      depth -= l.h
    }
    return value
  }
  const support = (bottom: number) => (sum(bottom) - sum(bottom - 8)) / 8
  let low = 0,
    high = total
  for (let i = 0; i < 45; i++) {
    const mid = (low + high) / 2
    if (support(mid) < p.density) low = mid
    else high = mid
  }
  return {
    layers,
    total,
    bottom: high,
    grounded: support(total) < p.density,
    submerged: Math.min(100, (100 * high) / 8),
    pressure: (depth: number) => (sum(depth) * 9.81) / 100000,
  }
}
// Recompute a monotonic heating trial from its initial state on every edit.
// The valve limits gauge pressure, the disc vents to ambient once opened.
export function vessel(p: Inputs, temp = p.temp) {
  const sealed = ((100 + p.start) * temp) / 300 - 100
  const trigger = (300 * (100 + p.limit)) / (100 + p.start)
  const activated = temp >= trigger
  const gauge = !activated || !p.device ? sealed : p.device === 1 ? p.limit : 0
  const lost = (100 * (sealed - gauge)) / (sealed + 100)
  return { sealed, gauge, trigger, lost, activated: !!p.device && activated }
}
