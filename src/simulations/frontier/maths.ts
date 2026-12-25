import type { Inputs } from '../../framework/contracts'
import { parseFunction } from '../functions/expression'
export function geometry(p: Inputs) {
  const a = (p.angle * Math.PI) / 180,
    dx = Math.cos(a),
    dy = Math.sin(a),
    distance = Math.abs(p.ax * dy - p.ay * dx),
    centre = -p.ax * dx - p.ay * dy,
    disc = p.radius ** 2 - distance ** 2
  const point = (t: number): [number, number] => [p.ax + t * dx, p.ay + t * dy]
  const roots =
    Math.abs(disc) < 1e-10
      ? [centre]
      : disc < 0
        ? []
        : [centre - Math.sqrt(disc), centre + Math.sqrt(disc)]
  return { point, roots, centre, distance }
}
export function rational(p: Inputs) {
  const reduced = (x: number) => (p.b === p.c ? 1 : x === p.c ? NaN : (x - p.b) / (x - p.c))
  const original = (x: number) => (x === p.a || x === p.c ? NaN : reduced(x))
  const excluded = [...new Set([p.a, p.c])],
    holes = excluded.filter((x) => Number.isFinite(reduced(x)))
  return { reduced, original, holes, excluded }
}
export function differentiate(p: Inputs, pair: string[]) {
  const f = parseFunction(pair[0]),
    g = parseFunction(pair[1])
  function at(t: number) {
    const b = g.at(t),
      a = f.at(p.rule === 2 ? b : t)
    return [a * b, b === 0 ? NaN : a / b, a, a + b, a - b][p.rule]
  }
  const x = p.x,
    b = g.at(x),
    u = p.rule === 2 ? b : x,
    a = f.at(u),
    da = f.derivative(u),
    db = g.derivative(x)
  const slope = Number.isFinite(at(x))
    ? [da * b + a * db, b === 0 ? NaN : (da * b - a * db) / (b * b), da * db, da + db, da - db][
        p.rule
      ]
    : NaN
  return { f, g, at, a, b, da, db, slope, check: (at(x + p.h) - at(x - p.h)) / (2 * p.h) }
}
export function tank(p: Inputs, depth = p.depth) {
  const h = (p.height * depth) / 100,
    r = p.radius * (p.shape ? depth / 100 : 1),
    area = Math.PI * r * r,
    volume = (area * h) / (p.shape ? 3 : 1)
  return { h, r, area, volume, rise: p.flow / (r * r), time: volume / (Math.PI * p.flow) }
}
export function cost(p: Inputs, quantity = p.quantity) {
  const total = p.price * quantity + p.fee
  return {
    total,
    unit: total / quantity,
    share: total / p.people,
    kg: quantity / p.people,
    percentage: (100 * p.fee) / total,
  }
}
