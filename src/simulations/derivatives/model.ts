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
