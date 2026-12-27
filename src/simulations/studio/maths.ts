import type { Inputs } from '../../framework/contracts'
import type { Point } from '../../framework/Chart'
const rad = Math.PI / 180
export function complex(p: Inputs): Point | null {
  const { a, b, c, d } = p,
    den = c * c + d * d,
    r = Math.hypot(a, b) ** p.power,
    t = p.power * Math.atan2(b, a)
  switch (p.op) {
    case 0:
      return [a + c, b + d]
    case 1:
      return [a - c, b - d]
    case 2:
      return [a * c - b * d, a * d + b * c]
    case 3:
      return den ? [(a * c + b * d) / den, (b * c - a * d) / den] : null
    case 4:
      return [a, -b]
    default:
      return [r * Math.cos(t), r * Math.sin(t)]
  }
}
export const population = Array.from(
  { length: 100 },
  (_, i) => (i < 60 ? 40 : 65) + (i % 10) * 2 + (Math.floor(i / 10) % 3),
)
const average = (a: number[]) => a.reduce((s, n) => s + n, 0) / a.length
export const truth = average(population)
export function draw(p: Inputs, seed = p.seed) {
  let state = seed >>> 0
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    let h = state
    h = Math.imul(h ^ (h >>> 16), 0x7feb352d)
    h = Math.imul(h ^ (h >>> 15), 0x846ca68b)
    return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32
  }
  function pick(start: number, n: number, count: number) {
    const pool = Array.from({ length: n }, (_, i) => i + start)
    return Array.from(
      { length: count },
      () => pool.splice(Math.floor(random() * pool.length), 1)[0],
    )
  }
  const n = p.groups * 10
  let ids: number[]
  if (p.method === 0) ids = pick(0, 100, n)
  else if (p.method === 1) ids = [...pick(0, 60, 0.6 * n), ...pick(60, 40, 0.4 * n)]
  else if (p.method === 2) {
    const t = random()
    ids = Array.from({ length: n }, (_, j) => Math.floor((100 * (j + t)) / n))
  } else if (p.method === 3)
    ids = pick(0, 10, p.groups).flatMap((i) => Array.from({ length: 10 }, (_, j) => 10 * i + j))
  else ids = Array.from({ length: n }, (_, i) => i)
  return { ids, ...sampleStats(ids)! }
}
export function sampleStats(ids: number[]) {
  if (!ids.length) return null
  const mean = average(ids.map((i) => population[i]))
  const groupB = ids.filter((i) => i >= 60).length
  return { mean, error: mean - truth, groupB }
}
export function estimate(p: Inputs) {
  const errors = Array.from({ length: p.trials }, (_, i) => draw(p, p.seed + i).error)
  const bias = average(errors)
  return {
    errors,
    bias,
    rmse: Math.sqrt(average(errors.map((e) => e * e))),
    spread: Math.sqrt(average(errors.map((e) => (e - bias) ** 2))),
  }
}
export function finance(p: Inputs) {
  const r = p.rate / 1200,
    term = p.years * 12,
    loan = p.mode === 1
  const base = r ? (p.principal * r) / -Math.expm1(-term * Math.log1p(r)) : p.principal / term
  let balance = p.principal,
    interest = 0,
    paid = 0
  const rows = Array.from({ length: term + 1 }, (_, month) => {
    const charge = month ? balance * r : 0
    const amount = month ? (loan ? Math.min(balance + charge, base + p.extra) : p.deposit) : 0
    balance += charge + (loan ? -amount : amount)
    if (loan && (balance < 1e-7 || month === term)) balance = 0
    interest += charge
    paid += amount
    return { month, charge, amount, balance, interest, paid }
  })
  return { base, term, rows, payoff: rows.find((r) => r.balance === 0)?.month }
}
export function triangles(p: Inputs) {
  // Standard convention: vertex A at origin, B on positive x axis, C above AB.
  const { a, b, c } = p,
    t = p.angle * rad
  function sides(a: number, b: number, c: number) {
    if (Math.min(a + b - c, a + c - b, b + c - a) <= 1e-9) return []
    const x = (b * b + c * c - a * a) / (2 * c),
      y = Math.sqrt(Math.max(0, b * b - x * x))
    const A = Math.atan2(y, x) / rad,
      B = Math.atan2(y, c - x) / rad
    return [{ a, b, c, A, B, C: 180 - A - B, x, y, area: (y * c) / 2 }]
  }
  if (p.mode === 0) return sides(a, b, c)
  if (p.mode === 1) return sides(Math.hypot(b * Math.sin(t), c - b * Math.cos(t)), b, c)
  if (p.mode === 2) {
    const v = a * a - (b * Math.sin(t)) ** 2
    if (v < -1e-9) return []
    const d = Math.sqrt(Math.max(0, v)),
      x = b * Math.cos(t)
    return (v < 1e-9 ? [x] : [x + d, x - d]).flatMap((c) => sides(a, b, c))
  }
  const C = 180 - p.angle - p.second
  return C > 0
    ? sides(
        (c * Math.sin(t)) / Math.sin(C * rad),
        (c * Math.sin(p.second * rad)) / Math.sin(C * rad),
        c,
      )
    : []
}
export const profiles = [
  'Line and axis',
  'Parabola and line',
  'Semicircle and axis',
  'Parallel lines',
  'Crossing curves',
  'Power curves',
]
export function profile(kind: number, u: number, first: number, second: number): Point {
  if (kind === 5) return [u ** first, u ** second]
  return [
    [u, 0],
    [u, u * u],
    [Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)), 0],
    [1, 0.5],
    [u, 1 - u],
  ][kind] as Point
}
export function integral(p: Inputs) {
  const f = (u: number) =>
    profile(p.kind, u, p.first, p.second).map((v) => v * p.height + p.offset) as Point
  const powerGap = (factor: number) =>
    Math.abs(1 / (1 + factor * p.first) - 1 / (1 + factor * p.second))
  const exactArea = p.length * p.height * [0.5, 1 / 6, Math.PI / 4, 0.5, 0.5, powerGap(1)][p.kind]
  const v0 = [1 / 3, 1 / 3 - 1 / 5, 2 / 3, 0.75, 0.5, powerGap(2)][p.kind]
  const volume = Math.PI * (p.length * p.height ** 2 * v0 + 2 * p.offset * exactArea)
  const dx = p.length / p.slices
  const slices = Array.from({ length: p.slices }, (_, i) => {
    const u = (i + p.rule / 2) / p.slices,
      [a, b] = f(u)
    const outer = Math.max(a, b),
      inner = Math.min(a, b)
    return {
      u,
      outer,
      inner,
      area: dx * (outer - inner),
      volume: Math.PI * dx * (outer ** 2 - inner ** 2),
    }
  })
  return {
    slices,
    volume,
    exactArea,
    f,
    approx: slices.reduce((s, v) => s + (p.mode ? v.volume : v.area), 0),
  }
}

export function convergence(p: Inputs) {
  const current = integral(p)
  const exact = p.mode ? current.volume : current.exactArea
  return [0, 1, 2].map((rule) =>
    Array.from({ length: 80 }, (_, i): Point => {
      const slices = i + 1
      return [slices, integral({ ...p, slices, rule }).approx - exact]
    }),
  )
}
