import type { Inputs } from '../../framework/contracts'
export const tau = 2 * Math.PI
// Distances in metres and source charges in nanocoulombs.
export function electric(p: Inputs, x = p.x, y = p.y) {
  let ex = 0,
    ey = 0,
    v = 0
  for (const [q, a, b] of [
    [p.q1, p.x1, p.y1],
    [p.q2, p.x2, p.y2],
  ]) {
    if (!q) continue
    const dx = x - a,
      dy = y - b,
      r = Math.hypot(dx, dy)
    if (r < 1e-9) return null
    v += (9 * q) / r
    ex += (9 * q * dx) / r ** 3
    ey += (9 * q * dy) / r ** 3
  }
  return { ex, ey, v, magnitude: Math.hypot(ex, ey) }
}
export function streamlines(p: Inputs) {
  const curves: number[][][] = []
  for (const [q, a, b] of [
    [p.q1, p.x1, p.y1],
    [p.q2, p.x2, p.y2],
  ]) {
    if (!q) continue
    for (let j = 0; j < 12; j++) {
      let x = a + 0.095 * Math.cos((tau * j) / 12),
        y = b + 0.095 * Math.sin((tau * j) / 12)
      const line = [[x, y]]
      for (let i = 0; i < 160; i++) {
        const field = electric(p, x, y)
        if (!field || field.magnitude < 1e-7) break
        const step = (0.041 * Math.sign(q)) / field.magnitude
        x += field.ex * step
        y += field.ey * step
        line.push([x, y])
        if (
          Math.abs(x) > 4.1 ||
          Math.abs(y) > 2.5 ||
          (p.q1 !== 0 && Math.hypot(x - p.x1, y - p.y1) < 0.08) ||
          (p.q2 !== 0 && Math.hypot(x - p.x2, y - p.y2) < 0.08)
        )
          break
      }
      if (line.length > 1) curves.push(q > 0 ? line : line.reverse())
    }
  }
  return curves
}
// Synthetic single-turn axial flux profile in webers, x measured in cm.
export function induction(p: Inputs, x = p.position) {
  const flux = (p.flip ? -1 : 1) * p.flux * 0.001 * Math.exp(-0.5 * (x / 4) ** 2)
  const emf = (p.turns * p.speed * x * flux) / 16
  return { flux, emf, current: p.open ? 0 : emf / p.resistance }
}
export function collision(p: Inputs) {
  const { left: m, right: n, u, v, bounce: e } = p
  const momentum = m * u + n * v
  const approaching = u > v
  const impulse = approaching ? (-(1 + e) * (u - v) * m * n) / (m + n) : 0
  const a = u + impulse / m,
    b = v - impulse / n
  const initial = (m * u * u + n * v * v) / 2,
    final = (m * a * a + n * b * b) / 2
  return {
    a,
    b,
    approaching,
    impulse,
    momentum,
    initial,
    final,
    loss: Math.max(0, initial - final),
    center: momentum / (m + n),
  }
}
export function oscillate(p: Inputs, phase = p.phase) {
  const omega = Math.sqrt(p.spring / p.mass),
    angle = (phase * tau) / 360
  const x = p.amplitude * Math.cos(angle),
    v = -p.amplitude * omega * Math.sin(angle)
  return {
    x,
    v,
    acc: -(omega ** 2) * x,
    period: tau / omega,
    potential: (p.spring * x * x) / 2,
    kinetic: (p.mass * v * v) / 2,
  }
}
export function flow(p: Inputs, d = p.outlet) {
  const area = Math.PI * (p.inlet / 200) ** 2
  const speed = p.speed * (p.inlet / d) ** 2
  const pressure =
    p.pressure -
    (p.density * 9.81 * (p.rise ?? 0)) / 1000 +
    (p.density * (p.speed ** 2 - speed ** 2)) / 2000
  return { speed, pressure, rate: area * p.speed * 1000 }
}

// Marching triangles on the same metre grid as the probe. A singular
// source leaves a small hole instead of joining incompatible samples.
export function contours(p: Inputs, level: number) {
  const paths: number[][][] = []
  const row = (j: number) =>
    Array.from({ length: 101 }, (_, i) => {
      const x = (i - 50) * 0.08,
        y = (j - 30) * 0.08
      return { x, y, v: electric(p, x, y)?.v }
    })
  let above = row(0)
  for (let j = 1; j <= 60; j++) {
    const below = row(j)
    for (let i = 1; i <= 100; i++) {
      const a = above[i - 1],
        b = above[i],
        c = below[i],
        d = below[i - 1]
      for (const tri of [
        [a, b, c],
        [a, c, d],
      ]) {
        const hit: number[][] = []
        for (let k = 0; k < 3; k++) {
          const u = tri[k],
            v = tri[(k + 1) % 3]
          if (u.v === undefined || v.v === undefined || u.v < level === v.v < level) continue
          const t = (level - u.v) / (v.v - u.v)
          hit.push([u.x + t * (v.x - u.x), u.y + t * (v.y - u.y)])
        }
        if (hit.length === 2) paths.push(hit)
      }
    }
    above = below
  }
  return paths
}
