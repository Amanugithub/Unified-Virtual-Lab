import type { Inputs } from '../../framework/contracts'
export const rad = Math.PI / 180
export function balance(p: Inputs) {
  const a = p.left * rad,
    b = p.right * rad
  const L = (p.weight * Math.cos(b)) / Math.sin(a + b),
    R = (p.weight * Math.cos(a)) / Math.sin(a + b)
  const x = p.pull * Math.cos(b) - L * Math.cos(a),
    y = L * Math.sin(a) + p.pull * Math.sin(b) - p.weight
  return { L, R, x, y, error: Math.hypot(x, y) }
}
// Equatorial field at one metre sets the scale of this ideal point dipole.
export function magnet(p: Inputs, x = p.x, y = p.y) {
  x -= p.mx ?? 0
  y -= p.my ?? 0
  const a = p.angle * rad,
    mx = Math.cos(a),
    my = Math.sin(a),
    r = Math.hypot(x, y)
  if (r < 0.6) return null
  const k = (3 * (x * mx + y * my)) / (r * r),
    s = p.strength / r ** 3
  const bx = s * (x * k - mx),
    by = s * (y * k - my) + p.earth
  const magnitude = Math.hypot(bx, by)
  return { bx, by, magnitude, direction: magnitude < 1e-9 ? null : Math.atan2(by, bx) }
}
export function coil(p: Inputs, current = p.current) {
  const B =
    (4e-7 * Math.PI * p.turns * current) / (p.length / 100 / [1, 80, 400][p.core] + p.gap / 1000)
  const force = (B * B * p.area * 1e-4) / (8e-7 * Math.PI)
  return { B, force, capacity: (force / 9.81) * 1000, lifts: force >= (9.81 * p.load) / 1000 }
}
export function transfer(p: Inputs, hot = p.hot) {
  const area = p.area / 10000,
    d = hot - p.room
  const conduction = ([0.04, 0.15, 0.8, 400][p.wall] * area * d) / (p.thickness / 1000)
  const convection = p.h * area * d
  const radiation =
    5.670374419e-8 * p.emissivity * area * ((hot + 273.15) ** 4 - (p.room + 273.15) ** 4)
  return { conduction, convection, radiation, total: conduction + convection + radiation }
}
export function rail(p: Inputs, temp = p.temp) {
  const alpha = [12, 23, 9, 17][p.material] * 1e-6,
    delta = temp - 20
  const change = 1000 * alpha * p.length * delta
  return {
    change,
    gap: p.clearance - change,
    alpha,
    close: 20 + p.clearance / (alpha * p.length * 1000),
    area: 2 * alpha * delta * 100,
    volume: 3 * alpha * delta * 100,
  }
}
export function echo(p: Inputs, distance = p.distance) {
  const speed = [0.343, 1.48, 299792.458][p.medium]
  const time = (2 * distance) / speed
  const second = (2 * (distance + p.spacing)) / speed
  const now = (p.progress / 100) * (second + p.width / speed)
  const pulse = (t: number, delay: number) =>
    Math.exp(-4 * Math.log(2) * (((t - delay) * speed) / p.width) ** 2)
  const signal = (t: number) =>
    pulse(t, 0) + (p.reflect / 100) * pulse(t, time) + 0.6 * pulse(t, second)
  return { time, speed, second, now, signal, resolution: p.width / 2 }
}

// Step one face of a slab from ambient to the selected block temperature.
// Sine-series solution of the 1D heat equation with fixed boundary values.
// The initial discontinuity is handled separately to avoid Gibbs ringing.
export function profile(p: Inputs) {
  const diffusivity = [0.75, 0.12, 0.45, 115][p.wall] // mm²/s, illustrative
  const tau = (diffusivity * p.seconds) / p.thickness ** 2
  const modes = tau === 0 ? 0 : Math.ceil(Math.sqrt(20 / tau) / Math.PI)
  return Array.from({ length: 41 }, (_, i) => {
    if (!i) return p.hot
    if (!tau || i === 40) return p.room
    const x = i / 40
    let value = 1 - x
    for (let n = 1; n <= modes; n++) {
      const k = n * Math.PI
      value -= (2 / k) * Math.sin(k * x) * Math.exp(-k * k * tau)
    }
    return p.room + (p.hot - p.room) * Math.max(0, Math.min(1, value))
  })
}
export const wire = (amps: number, cm: number) => (20 * amps) / cm // µT around a long straight wire

// Reproducible hidden distances so observation reports can replay each target.
export const hiddenRange = (sample: number) => (30 + ((sample * 113) % 251)) / 10
