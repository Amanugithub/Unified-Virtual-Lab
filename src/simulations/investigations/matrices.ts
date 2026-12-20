export type Matrix = number[][]
export const operations = [
  'Multiply',
  'Add',
  'Subtract',
  'Scale',
  'Transpose',
  'Determinant',
  'Inverse',
  'Solve system',
  'Row operations',
] as const
export type Operation = (typeof operations)[number]
export const transpose = (a: Matrix) => a[0].map((_, i) => a.map((row) => row[i]))
export const multiply = (a: Matrix, b: Matrix) =>
  a.map((row) => transpose(b).map((col) => row.reduce((n, x, i) => n + x * col[i], 0)))
export const minor = (a: Matrix, r: number, c: number) =>
  a.filter((_, i) => i !== r).map((row) => row.filter((_, j) => j !== c))
export function determinant(a: Matrix): number {
  if (a.length === 1) return a[0][0]
  // Entries have at most two decimal places. Expand with integer hundredths to preserve exact zero.
  const rows = a.map((row) => row.map((x) => Math.round(100 * x)))
  const [[x, y, z], [d, e, f]] = rows
  if (a.length === 2) return (x * e - y * d) / 1e4
  const [g, h, i] = rows[2]
  return (x * (e * i - f * h) - y * (d * i - f * g) + z * (d * h - e * g)) / 1e6
}
export function cofactor(a: Matrix, i: number, j: number): number {
  return (-1) ** (i + j) * determinant(minor(a, i, j))
}
export const scale = (a: Matrix, f: number) => a.map((row) => row.map((n) => n * f))
export function calculate(a: Matrix, b: Matrix, op: Operation, k: number) {
  if (op === 'Add' || op === 'Subtract')
    return a.map((row, i) => row.map((v, j) => v + (op === 'Add' ? 1 : -1) * b[i][j]))
  if (op === 'Transpose') return transpose(a)
  if (op === 'Scale') return scale(a, k)
  if (op === 'Multiply') return multiply(a, b)
  if (op === 'Row operations') return a
  const det = determinant(a)
  if (op === 'Determinant') return [[det]]
  if (!det) return null
  if (op === 'Solve system')
    return a.map((_, j) => [
      determinant(a.map((row, i) => row.map((v, c) => (j === c ? b[i][0] : v)))) / det,
    ])
  return scale(transpose(a.map((row, i) => row.map((_, j) => cofactor(a, i, j)))), 1 / det)
}
export type RowMove = {
  kind: 'Swap' | 'Multiply row' | 'Add multiple'
  target: number
  source: number
  factor: number
}
export function applyMove(a: Matrix, { kind, target, source, factor }: RowMove) {
  return a.map((row, i) => {
    if (kind === 'Swap') return i === target ? a[source] : i === source ? a[target] : row
    if (i !== target) return row
    return row.map((v, j) => (kind === 'Multiply row' ? v * factor : v + factor * a[source][j]))
  })
}
// Keep snapshots of equivalent augmented systems for step-by-step elimination.
export function eliminate(a: Matrix, b: Matrix) {
  let m = a.map((row, i) => [...row, b[i][0]])
  const steps = [{ label: 'Start', m }]
  const tidy = (n: number) => (Math.abs(n) < 1e-10 ? 0 : n)
  function perform(move: RowMove) {
    m = applyMove(m, move).map((row) => row.map(tidy))
    steps.push({ label: describe(move), m })
  }
  let pivot = 0
  for (let j = 0; j < a.length; j++) {
    const i = m.findIndex((row, r) => r >= pivot && tidy(row[j]) !== 0)
    if (i === -1) continue
    if (i !== pivot) perform({ kind: 'Swap', target: pivot, source: i, factor: 1 })
    if (m[pivot][j] !== 1)
      perform({ kind: 'Multiply row', target: pivot, source: 0, factor: 1 / m[pivot][j] })
    for (let r = 0; r < a.length; r++)
      if (r !== pivot && m[r][j] !== 0)
        perform({ kind: 'Add multiple', target: r, source: pivot, factor: -m[r][j] })
    pivot++
  }
  const inconsistent = m.some((row) => row.slice(0, -1).every((v) => v === 0) && row.at(-1) !== 0)
  return {
    steps,
    status: inconsistent
      ? 'No solution'
      : pivot < a.length
        ? 'Infinitely many solutions'
        : 'Unique solution',
  }
}
export function describe({ kind, target, source, factor }: RowMove) {
  const a = 'R' + (target + 1),
    b = 'R' + (source + 1),
    f = +factor.toPrecision(6)
  return kind === 'Swap'
    ? a + ' ↔ ' + b
    : kind === 'Multiply row'
      ? a + ' ← ' + f + ' × ' + a
      : a + ' ← ' + a + ' + (' + f + ') × ' + b
}
