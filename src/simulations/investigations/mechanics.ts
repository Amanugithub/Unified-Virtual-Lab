import type { Inputs } from '../../framework/contracts'
export function friction({ mass, push, mu, ratio, sliding }: Inputs) {
  const limit = mu * mass * 9.8
  const moving = !!sliding || push > limit + 1e-12
  const opposing = moving ? limit * ratio : push
  return { limit, moving, opposing, acceleration: (push - opposing) / mass }
}
export function circuit({ voltage, r1, r2, parallel, open }: Inputs) {
  const resistance = parallel ? (r1 * r2) / (r1 + r2) : r1 + r2
  const current = open ? 0 : voltage / resistance
  const v1 = parallel ? (open ? 0 : voltage) : current * r1
  const v2 = parallel ? v1 : current * r2
  return { current, resistance, v1, v2, i1: v1 / r1, i2: v2 / r2, power: current * voltage }
}
export function press({ force, a, b, stroke }: Inputs) {
  const gain = b / a
  return {
    gain,
    output: force * gain,
    distance: stroke / gain,
    work: (force * stroke) / 100,
    pressure: (force * 10) / a,
  }
}
// Kepler equation for a negligible mass in AU and years around one solar mass.
export const periodYears = (a: number) => a ** 1.5
export function orbit({ a, e, phase }: Inputs) {
  const period = periodYears(a)
  const b = a * Math.sqrt(1 - e * e)
  function at(degrees: number) {
    const mean = (degrees * Math.PI) / 180
    let E = mean
    for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - mean) / (1 - e * Math.cos(E))
    const x = a * (Math.cos(E) - e),
      y = b * Math.sin(E)
    const r = Math.hypot(x, y)
    return { x, y, r, speed: 2 * Math.PI * Math.sqrt(2 / r - 1 / a) }
  }
  return { period, b, at, area: (Math.PI * a * b) / 12, ...at(phase) }
}

// Recover mean anomaly from a point in the orbital plane, relative to the ellipse centre.
export function orbitalPhase(x: number, y: number, e: number) {
  const angle = Math.atan2(y / Math.sqrt(1 - e * e), x)
  return (((angle - e * Math.sin(angle)) * 180) / Math.PI + 360) % 360
}
