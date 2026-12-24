import type { Inputs } from '../../framework/contracts'
import type { V } from '../expansion/Rotate'
export const species = [
  {
    formula: 'CH4',
    center: 'C',
    outer: 'H',
    bonds: 4,
    lone: 0,
    angle: 109.47,
    shape: 'Tetrahedral',
  },
  {
    formula: 'NH3',
    center: 'N',
    outer: 'H',
    bonds: 3,
    lone: 1,
    angle: 107,
    shape: 'Trigonal pyramidal',
  },
  { formula: 'H2O', center: 'O', outer: 'H', bonds: 2, lone: 2, angle: 104.5, shape: 'Bent' },
  { formula: 'CO2', center: 'C', outer: 'O', bonds: 2, lone: 0, angle: 180, shape: 'Linear' },
  {
    formula: 'BF3',
    center: 'B',
    outer: 'F',
    bonds: 3,
    lone: 0,
    angle: 120,
    shape: 'Trigonal planar',
  },
  {
    formula: 'PCl5',
    center: 'P',
    outer: 'Cl',
    bonds: 5,
    lone: 0,
    angle: 90,
    shape: 'Trigonal bipyramidal',
  },
  { formula: 'SF6', center: 'S', outer: 'F', bonds: 6, lone: 0, angle: 90, shape: 'Octahedral' },
  { formula: 'SF4', center: 'S', outer: 'F', bonds: 4, lone: 1, angle: 90, shape: 'Seesaw' },
  {
    formula: 'XeF4',
    center: 'Xe',
    outer: 'F',
    bonds: 4,
    lone: 2,
    angle: 90,
    shape: 'Square planar',
  },
  { formula: 'SO2', center: 'S', outer: 'O', bonds: 2, lone: 1, angle: 119, shape: 'Bent' },
]
export function geometry(i: number, axial = false) {
  const s = species[i],
    domains = s.bonds + s.lone
  const orbit = (n: number, y = 0): V[] =>
    Array.from({ length: n }, (_, j) => {
      const t = (j * 2 * Math.PI) / n - (domains === 5 ? Math.PI / 6 : 0),
        h = Math.sqrt(1 - y * y)
      return [h * Math.cos(t), y, h * Math.sin(t)]
    })
  const axis: V[] = [
    [0, 1, 0],
    [0, -1, 0],
  ]
  let points =
    domains === 4
      ? [...orbit(3, -1 / 3), axis[0]]
      : domains > 4
        ? [...orbit(domains - 2), ...axis]
        : orbit(domains)
  if (i === 1)
    points = [...orbit(3, -Math.sqrt((Math.cos((107 * Math.PI) / 180) + 0.5) / 1.5)), axis[0]]
  if (i === 2) {
    const t = (52.25 * Math.PI) / 180
    points = [
      [Math.sin(t), -Math.cos(t), 0],
      [-Math.sin(t), -Math.cos(t), 0],
      [0, 0.65, 0.76],
      [0, 0.65, -0.76],
    ]
  }
  if (i === 7 && !axial) points = [points[1], points[2], ...axis, points[0]]
  if (i === 9) {
    const a = (59.5 * Math.PI) / 180
    points = [[Math.sin(a), -Math.cos(a), 0], [-Math.sin(a), -Math.cos(a), 0], axis[0]]
  }
  const contacts = points
    .slice(s.bonds)
    .map(
      (v) =>
        points
          .slice(0, s.bonds)
          .filter((u) => Math.abs(u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) < 1e-6).length,
    )
  const order = s.outer === 'O' ? 2 : 1,
    outerPairs = s.outer === 'H' ? 0 : s.outer === 'O' ? 2 : 3
  return {
    ...s,
    contacts,
    shape: i === 7 && axial ? 'Axial trial' : s.shape,
    arrangement: [
      '',
      '',
      'Linear',
      'Trigonal planar',
      'Tetrahedral',
      'Trigonal bipyramidal',
      'Octahedral',
    ][domains],
    points,
    order,
    outerPairs,
    electrons: 2 * (s.lone + s.bonds * (order + outerPairs)),
  }
}
export function lake(p: Inputs) {
  let oxygen = p.oxygen,
    algae = 1,
    nutrients = p.nutrients,
    demand = p.waste
  return Array.from({ length: 31 }, (_, day) => {
    const row = { day, oxygen, algae, nutrients, demand }
    const growth = Math.min(nutrients, (0.32 * algae * nutrients) / (1 + nutrients)),
      death = 0.14 * algae
    const decay = Math.min(0.22 * demand, oxygen)
    demand += 1.8 * death - decay
    nutrients -= growth
    oxygen = Math.max(0, oxygen - decay + 0.2 * growth - 0.09 * algae + p.air * (9 - oxygen))
    algae += growth - death
    return row
  })
}
export function crystal(kind: number) {
  const sites: { pos: V; species: number; share: number }[] = []
  for (const x of [-1, 0, 1])
    for (const y of [-1, 0, 1])
      for (const z of [-1, 0, 1]) {
        const edges = Math.abs(x) + Math.abs(y) + Math.abs(z)
        if (
          edges === 3 ||
          kind === 3 ||
          (edges === 0 && (kind === 1 || kind === 4)) ||
          (edges === 1 && kind === 2)
        )
          sites.push({
            pos: [x, y, z],
            species: kind >= 3 && edges % 2 === 0 ? 1 : 0,
            share: 1 / 2 ** edges,
          })
      }
  return sites
}
export function corrosion(p: Inputs, t = p.days) {
  const exposed = p.coat === 0 || !!p.scratch
  const contact = !!p.water && !!p.air && exposed
  const demand = t * (1 + p.salt * 2)
  const protection = p.coat === 2 ? p.zinc : 0
  const consumed = contact ? Math.min(demand, protection) : 0
  const attack = contact ? (demand - consumed) * (p.coat === 3 ? 2 : 1) : 0
  return { attack, consumed, remaining: protection - consumed, exposed, contact }
}
export const monomers = [
  { name: 'Ethene', group: 'H', polymer: 'Polyethylene', mass: 28.05 },
  { name: 'Propene', group: 'CH3', polymer: 'Polypropylene', mass: 42.08 },
  { name: 'Chloroethene', group: 'Cl', polymer: 'PVC', mass: 62.5 },
  { name: 'Styrene', group: 'C6H5', polymer: 'Polystyrene', mass: 104.15 },
]
export function chain(p: Inputs) {
  const m = monomers[p.kind],
    used = Math.min(p.feed, p.steps)
  return {
    ...m,
    used,
    left: p.feed - used,
    molar: used * m.mass,
    conversion: (100 * used) / p.feed,
  }
}

// Blank dilution water contributes oxygen, no demand. No photosynthesis,
// external oxygen exchange or seed correction in this teaching model.
export function bottle(p: Inputs, day = p.incubation) {
  const fraction = p.percent / 100
  const start = fraction * p.oxygen + (1 - fraction) * 9
  const remaining = Math.max(0, start - p.waste * fraction * (1 - 0.78 ** day))
  const used = start - remaining
  return { start, remaining, used, bod: day === 5 && remaining > 0 ? used / fraction : null }
}
