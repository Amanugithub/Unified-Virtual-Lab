import type { Inputs } from '../../framework/contracts'
import type { Point } from '../../framework/Chart'
export const rad = Math.PI / 180
export function section(p: Inputs) {
  const t = p.tilt * rad,
    slope = Math.tan(t)
  const e = Math.SQRT2 * Math.sin(t)
  const type =
    p.tilt === 0 ? 'Circle' : p.tilt < 45 ? 'Ellipse' : p.tilt === 45 ? 'Parabola' : 'Hyperbola'
  const slices: { xyz: [number, number, number]; uv: Point }[][] = []
  let active = false
  for (let i = 0; i <= 720; i++) {
    const angle = (i * Math.PI) / 360,
      z = p.offset / (1 - slope * Math.cos(angle))
    if (!Number.isFinite(z) || Math.abs(z) > 4) {
      active = false
      continue
    }
    if (!active) slices.push([])
    const x = z * Math.cos(angle),
      y = z * Math.sin(angle)
    slices.at(-1)!.push({ xyz: [x, z, y], uv: [x / Math.cos(t), y] })
    active = true
  }
  return { slices, type, e, slope }
}
export function wave(p: Inputs, x = p.angle) {
  const theta = (x - p.shift) * rad * p.freq
  const c = Math.cos(theta),
    s = Math.sin(theta)
  const raw = p.fn === 0 ? s : p.fn === 1 ? c : Math.abs(c) < 1e-10 ? null : Math.tan(theta)
  return {
    theta,
    c,
    s,
    value: raw === null ? null : p.amp * raw + p.lift,
    period: (p.fn === 2 ? 180 : 360) / p.freq,
  }
}
export function optimum(p: Inputs, x = p.size) {
  const a = p.resource
  if (p.problem === 2)
    return {
      name: 'Revenue (birr)',
      max: 12,
      at: 6,
      value: x * (6 - 0.5 * x),
      derivative: 6 - x,
      second: -1,
    }
  if (p.problem === 1)
    return {
      name: 'Volume (cm³)',
      max: a / 2,
      at: a / 6,
      value: x * (a - 2 * x) ** 2,
      derivative: (a - 2 * x) * (a - 6 * x),
      second: 24 * x - 8 * a,
    }
  return {
    name: 'Area (cm²)',
    max: a / 2,
    at: a / 4,
    value: x * (a / 2 - x),
    derivative: a / 2 - 2 * x,
    second: -2,
  }
}
export function count(n: number, r: number) {
  if (r > n || r < 0) return { permutations: 0, combinations: 0 }
  const k = r
  let permutations = 1,
    combinations = 1
  for (let i = 1; i <= k; i++) {
    permutations *= n - i + 1
    combinations = (combinations * (n - i + 1)) / i
  }
  return { permutations, combinations }
}
export function arrangements(n: number, k: number, ordered: boolean) {
  const samples: string[] = []
  function visit(prefix: number[]) {
    if (samples.length >= 24) return
    if (prefix.length === k) {
      samples.push(prefix.map((i) => String.fromCharCode(65 + i)).join('') || '∅')
      return
    }
    for (let j = ordered ? 0 : (prefix.at(-1) ?? -1) + 1; j < n; j++)
      if (!prefix.includes(j)) visit([...prefix, j])
  }
  visit([])
  return samples
}
export function combine(
  f: (x: number) => number,
  g: (x: number) => number,
  x: number,
  mode: number,
) {
  const a = f(x),
    b = g(x)
  if (mode === 0) return Number.isFinite(a) ? g(a) : NaN
  if (mode === 1) return Number.isFinite(b) ? f(b) : NaN
  if (mode === 2) return g(x)
  if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN
  return [a + b, a - b, a * b, b ? a / b : NaN][mode - 3]
}

// On the plane x=u cos(t), z=h+u sin(t), solve v²=(z+x)(z−x).
// Insert exact vertices so a narrow tip cannot disappear between samples.
export function conicGraph(p: Inputs, left: number, right: number) {
  const t = p.tilt * rad,
    h = p.offset,
    s = Math.sin(t),
    c = Math.cos(t)
  const near = -h / (s + c),
    far = p.tilt === 45 ? Infinity : -h / (s - c)
  const spans =
    p.tilt <= 45
      ? [[near, far]]
      : [
          [-Infinity, far],
          [near, Infinity],
        ]
  const lines: Point[][] = []
  for (const [low, high] of spans) {
    const a = Math.max(left, low),
      b = Math.min(right, high)
    if (b <= a) continue
    const upper: Point[] = Array.from({ length: 501 }, (_, i) => {
      const u = a + ((b - a) * (1 - Math.cos((Math.PI * i) / 500))) / 2
      return [u, Math.sqrt(Math.max(0, (h + u * (s + c)) * (h + u * (s - c))))]
    })
    lines.push(
      upper,
      upper.map(([u, v]) => [u, -v]),
    )
  }
  return lines
}
