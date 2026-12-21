export type Branch = { a: number; b: number; ohms: number }
export type Board = { branches: Branch[]; probes: [number, number] }
export const terminals = 'ABCDEFGHI'
export const supply = 3,
  ground = 5
export function network({ branches, probes }: Board, volts: number) {
  // Contract ideal wires before solving Kirchhoff's current equations for a unit supply.
  const nodes = Array.from({ length: 9 }, (_, i) => i)
  for (const { a, b, ohms } of branches)
    if (!ohms) {
      const from = nodes[b]
      nodes.forEach((v, i) => {
        if (v === from) nodes[i] = nodes[a]
      })
    }
  const plus = nodes[supply],
    minus = nodes[ground]
  if (plus === minus) return null
  const loads = branches
    .filter((r) => r.ohms)
    .map(({ a, b, ohms }) => ({ a: nodes[a], b: nodes[b], g: 1 / ohms }))
  const connected = new Set([plus, minus])
  for (const i of connected)
    for (const { a, b } of loads) {
      if (a === i) connected.add(b)
      if (b === i) connected.add(a)
    }
  const unknown = [...connected].slice(2)
  const system = unknown.map((i) => {
    const row = Array<number>(unknown.length + 1).fill(0)
    for (const { a, b, g } of loads) {
      if (a !== i && b !== i) continue
      const j = a === i ? b : a
      row[unknown.indexOf(i)] += g
      if (j === plus) row[unknown.length] += g
      else if (j !== minus) row[unknown.indexOf(j)] -= g
    }
    return row
  })
  // Each connected component touches a fixed voltage, so the reduced Laplacian is positive definite.
  system.forEach((row, i) => {
    const divisor = row[i]
    row.forEach((x, k) => (row[k] = x / divisor))
    system.forEach((other, j) => {
      if (i === j) return
      const scale = other[i]
      row.forEach((x, k) => (other[k] -= scale * x))
    })
  })
  const unit = nodes.map((n) =>
    n === plus ? 1 : n === minus ? 0 : system[unknown.indexOf(n)]?.at(-1),
  )
  const drop = (a: number, b: number) =>
    nodes[a] === nodes[b]
      ? 0
      : unit[a] === undefined || unit[b] === undefined
        ? null
        : unit[a] - unit[b]
  const amps = branches.map(({ a, b, ohms }) => (ohms ? (volts * (drop(a, b) ?? 0)) / ohms : null))
  const conductance = branches.reduce(
    (sum, { a, b, ohms }) => (ohms ? sum + (drop(a, b) ?? 0) ** 2 / ohms : sum),
    0,
  )
  const reading = drop(...probes)
  return {
    amps,
    probe: reading === null ? null : reading * volts,
    resistance: conductance < 1e-12 ? null : 1 / conductance,
    current: conductance < 1e-12 ? 0 : conductance * volts,
  }
}
