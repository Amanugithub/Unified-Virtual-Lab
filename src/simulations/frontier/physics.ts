import type { Inputs } from '../../framework/contracts'
export const rad = Math.PI / 180
export function ramp(p: Inputs, travel = p.travel) {
  const angle = p.angle * rad,
    total = p.mass * 9.81 * p.length * Math.sin(angle),
    heat = (p.mass * 9.81 * p.mu * Math.cos(angle) * p.length * travel) / 100,
    kinetic = (total * travel) / 100 - heat
  return {
    total,
    descentTime: Math.sqrt((2 * p.length) / (9.81 * (Math.sin(angle) - p.mu * Math.cos(angle)))),
    heat,
    kinetic,
    potential: total * (1 - travel / 100),
    speed: Math.sqrt((2 * kinetic) / p.mass),
  }
}
export function orbit(p: Inputs) {
  const a = p.phase * rad,
    time = p.release / 1000,
    dx = -Math.sin(a),
    dy = Math.cos(a),
    ac = p.speed ** 2 / p.radius
  return {
    dx,
    dy,
    x: p.radius * dy + time * p.speed * dx,
    y: -p.radius * dx + time * p.speed * dy,
    period: (2 * Math.PI * p.radius) / p.speed,
    ac: time ? 0 : ac,
  }
}
// kJ per kilogram measured from ice at –20 °C, at atmospheric pressure
export function water(p: Inputs, heat = p.heat) {
  const q = heat / p.mass,
    melt = Math.max(0, Math.min(1, (q - 42) / 334)),
    gas = Math.max(0, Math.min(1, (q - 796) / 2256))
  const temp =
    q < 42
      ? q / 2.1 - 20
      : q <= 376
        ? 0
        : q < 796
          ? (q - 376) / 4.2
          : q <= 3052
            ? 100
            : 100 + (q - 3052) / 2
  return { temp, gas, ice: 1 - melt, liquid: melt - gas, seconds: (1000 * heat) / p.power }
}
export function balance(p: Inputs) {
  const half = p.width / 2,
    x = (half * p.offset) / 100,
    hit = x + p.height * Math.tan(p.tilt * rad),
    critical = Math.atan2(half - x, p.height) / rad
  return {
    x,
    half,
    hit,
    critical,
    state:
      Math.abs(hit - half) < 1e-9 ? 'At threshold' : hit > half ? 'Tips downhill' : 'Supported',
  }
}
export function transformer(p: Inputs) {
  const ratio = p.secondary / p.primary,
    v = p.volts * ratio,
    i = p.open ? 0 : v / p.load
  return { ratio, v, i, input: i * ratio, power: v * i }
}
