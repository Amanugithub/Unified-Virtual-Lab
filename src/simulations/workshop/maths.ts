import type { Inputs } from '../../framework/contracts'
export function line(p: Inputs, angle = p.angle) {
  const a = (angle * Math.PI) / 180,
    dx = Math.cos(a),
    dy = Math.sin(a)
  const t = (p.x - p.ax) * dx + (p.y - p.ay) * dy
  const fx = p.ax + t * dx,
    fy = p.ay + t * dy
  const signed = (p.y - p.ay) * dx - (p.x - p.ax) * dy
  return {
    dx,
    dy,
    t,
    fx,
    fy,
    signed,
    distance: Math.abs(signed),
    trial: Math.hypot(signed, t - p.trial),
  }
}
export function business(p: Inputs, q = p.units) {
  const cents = p.price * (100 - p.discount),
    margin = (cents - p.cost * 100) / 100
  const revenue = (q * cents) / 100,
    expense = p.fixed + q * p.cost
  return {
    revenue,
    expense,
    margin,
    profit: (q * cents - 100 * expense) / 100,
    threshold: margin > 0 ? p.fixed / margin : null,
  }
}
export type Point = [number, number]
// The production polygon has two resource boundaries and the coordinate axes.
export function plan(p: Inputs) {
  const { hours, stock, x, y, a, b } = p
  const feasible = (u: number, v: number) =>
    u >= 0 && v >= 0 && 2 * u + v <= hours + 1e-9 && u + 2 * v <= stock + 1e-9
  const vertices: Point[] = [
    [0, 0],
    [Math.min(hours / 2, stock), 0],
  ]
  const cross: Point = [(2 * hours - stock) / 3, (2 * stock - hours) / 3]
  if (cross[0] > 0 && cross[1] > 0) vertices.push(cross)
  vertices.push([0, Math.min(hours, stock / 2)])
  const value = ([u, v]: Point) => a * u + b * v
  const choices = p.whole
    ? Array.from({ length: Math.floor(Math.min(hours / 2, stock)) + 1 }, (_, u): Point => [
        u,
        Math.floor(Math.min(hours - 2 * u, (stock - u) / 2)),
      ])
    : vertices
  const best = choices.reduce((m, c) => (value(c) > value(m) ? c : m))
  const valid = feasible(x, y) && (!p.whole || (Number.isInteger(x) && Number.isInteger(y)))
  return {
    vertices,
    best,
    valid,
    score: value([x, y]),
    optimal: value(best),
    continuous: Math.max(...vertices.map(value)),
    ties: choices.filter((c) => Math.abs(value(c) - value(best)) < 1e-7).length,
  }
}
export function freight(p: Inputs, x = p.ship) {
  // Shipments ordered north→east, north→west, south→east, south→west.
  const loads = [x, p.north - x, p.east - x, 100 - p.north - p.east + x]
  const low = Math.max(0, p.north + p.east - 100),
    high = Math.min(p.north, p.east)
  const slope = p.ne - p.nw - p.se + p.sw
  const cost = (v: number) =>
    p.nw * p.north + p.se * p.east + p.sw * (100 - p.north - p.east) + slope * v
  const best = slope < 0 ? high : low
  return {
    loads,
    low,
    high,
    best,
    valid: x >= low && x <= high,
    total: cost(x),
    min: cost(best),
    slope,
  }
}
export function asset(p: Inputs, year = p.year) {
  const straight = p.asset * (1 - year / 10)
  const declining = p.asset * (1 - p.rate / 100) ** year
  return { straight, declining }
}
