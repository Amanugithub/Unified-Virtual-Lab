import { parseFunction } from '../functions/expression'
import type { Inputs } from '../../framework/contracts'

export function slopes(absolute: boolean, a: number, h: number) {
  if (!Number.isFinite(a) || !Number.isFinite(h) || Math.abs(h) < 0.0001)
    throw RangeError('Invalid point or step')
  const f = absolute ? Math.abs : (x: number) => x * x
  // Expand the quadratic quotient to avoid subtracting nearly equal squares.
  // On a single branch of |x| the slope is exact, even for very small steps.
  const b = a + h
  const secant = !absolute
    ? 2 * a + h
    : a >= 0 && b >= 0
      ? 1
      : a <= 0 && b <= 0
        ? -1
        : (f(b) - f(a)) / h
  const tangent = absolute ? (a === 0 ? null : Math.sign(a)) : 2 * a
  const normal =
    tangent === null
      ? null
      : tangent === 0
        ? 'vertical'
        : Number.isFinite(-1 / tangent)
          ? -1 / tangent
          : 'reciprocal'
  return { f, secant, tangent, normal } as const
}

export const curves = [
  ['Square', 'x^2'],
  ['Absolute value', 'abs(x)'],
  ['Cubic', 'x^3-3x'],
  ['Sine', 'sin(x)'],
  ['Cosine', 'cos(x)'],
  ['Exponential', 'exp(x)'],
  ['Natural log', 'ln(x)'],
  ['Square root', 'sqrt(x)'],
  ['Reciprocal', '1/x'],
  ['Linear', '2x-1'],
  ['Quartic', 'x^4-2x^2'],
  ['Arctangent', 'atan(x)'],
]
const rules = curves.map(([, rule]) => parseFunction(rule))
export function measure({ a, h, curve }: Inputs, source?: string) {
  const fn = source ? parseFunction(source) : rules[curve]
  const b = a + h,
    ya = fn.at(a),
    yb = fn.at(b)
  const exact = !source && curve < 2 ? slopes(curve === 1, a, h) : null
  const valid = Number.isFinite(ya) && Number.isFinite(yb)
  const secant = exact?.secant ?? (yb - ya) / h
  const tangent = Number.isFinite(ya) ? fn.derivative(a) : NaN
  const normal = tangent === 0 ? ('Vertical' as const) : -1 / tangent
  const issue = !valid
    ? 'Outside the domain. Move ' +
      (!Number.isFinite(ya) ? 'A' : 'B') +
      ' onto a defined part of the curve.'
    : Math.max(Math.abs(ya), Math.abs(yb)) > 1e10
      ? 'Values exceed the graph range. Try points closer to the origin.'
      : !Number.isFinite(secant)
        ? 'Slope exceeds the numerical range. Move the points closer to the origin.'
        : undefined
  return {
    fn,
    a,
    h,
    b,
    ya,
    yb,
    tangent,
    normal,
    secant,
    issue,
    corner: !source && curve === 1 && a === 0,
  }
}
export type Measurement = ReturnType<typeof measure>

export function approachRows({ a, h, fn, ya }: Measurement) {
  const samples = [1, 0.1, 0.01, 0.001, 0.0001]
  const slope = (step: number) => (fn.at(a + step) - ya) / step
  return samples.map((step) => ({
    step,
    left: slope(-step),
    right: slope(step),
    active: Math.abs(h) === step,
  }))
}
