export function slopes(absolute: boolean, a: number, h: number) {
  if (!Number.isFinite(a) || !Number.isFinite(h) || Math.abs(h) < 0.0001)
    throw RangeError('Invalid point or step')
  const f = absolute ? Math.abs : (x: number) => x * x
  // Expand the quadratic quotient to avoid subtracting nearly equal squares.
  const secant = absolute ? (f(a + h) - f(a)) / h : 2 * a + h
  const tangent = absolute ? (a === 0 ? null : Math.sign(a)) : 2 * a
  const normal: number | 'vertical' | null =
    tangent === null ? null : tangent === 0 ? 'vertical' : -1 / tangent
  return { f, secant, tangent, normal } as const
}
