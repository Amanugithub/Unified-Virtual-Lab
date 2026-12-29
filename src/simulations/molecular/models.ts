import type { Inputs } from '../../framework/contracts'
export const elements = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ')
export const shells = [
  ['1s', 1],
  ['2s', 1],
  ['2p', 3],
  ['3s', 1],
  ['3p', 3],
  ['4s', 1],
] as const
// Two bits per orbital, one per spin. Equal-energy boxes may be permuted.
export function configure(z: number, manual = -1) {
  let left = z,
    offset = 0,
    ground = 0
  const rows = shells.map(([name, n]) => {
    const count = Math.max(0, Math.min(2 * n, left))
    left -= count
    const boxes = Array.from({ length: n }, (_, i) => {
      const shift = 2 * (offset + i),
        expected = +(i < count) + 2 * +(i + n < count)
      ground |= expected << shift
      const bits = manual < 0 ? expected : (manual >> shift) & 3
      return { shift, bits }
    })
    offset += n
    const single = boxes.filter((b) => b.bits === 1 || b.bits === 2)
    const filled = single.length + 2 * boxes.filter((b) => b.bits === 3).length
    return {
      name,
      boxes,
      filled,
      count,
      singles: single.length,
      hund:
        single.length === Math.min(filled, 2 * n - filled) &&
        new Set(single.map((b) => b.bits)).size <= 1,
    }
  })
  const placed = rows.reduce((s, r) => s + r.filled, 0),
    unpaired = rows.reduce((s, r) => s + r.singles, 0)
  const state =
    placed !== z
      ? 'Check electron count'
      : rows.some((r) => r.filled !== r.count)
        ? 'Check Aufbau'
        : rows.some((r) => !r.hund)
          ? 'Check Hund'
          : 'Ground state'
  return { rows, ground, placed, unpaired, state }
}
type Vec = [number, number, number]
export function hybrid(p: Inputs) {
  const count = p.mix + 2
  const directions: Vec[] =
    count === 4
      ? [
          [1, 1, 1],
          [1, -1, -1],
          [-1, 1, -1],
          [-1, -1, 1],
        ].map((a) => a.map((x) => x / Math.sqrt(3)) as Vec)
      : Array.from({ length: count }, (_, i) => [
          Math.cos((i * 2 * Math.PI) / count),
          Math.sin((i * 2 * Math.PI) / count),
          0,
        ])
  const angle = (Math.acos(-1 / (count - 1)) * 180) / Math.PI
  return { directions, count, angle, percent: 100 / count, pi: 4 - count }
}
// Illustrative dimensionless pair potential. r is measured in reference lengths.
export const molecules = [
  { name: 'Methane', kind: 'Dispersion', depth: 1, formula: 'CH4' },
  { name: 'Hydrogen chloride', kind: 'Dipole attraction', depth: 1.6, formula: 'HCl' },
  { name: 'Water', kind: 'Hydrogen bonding', depth: 3, formula: 'H2O' },
]
export function pair(p: Inputs, distance = p.distance) {
  const extra = molecules[p.kind].depth - 1
  const attractive = 1 + (extra * (1 + Math.cos((p.angle * Math.PI) / 180))) / 2
  const u = distance ** -6
  return {
    potential: u * u - 2 * attractive * u,
    force: (12 * u * (u - attractive)) / distance,
    minimum: attractive ** (-1 / 6),
    well: attractive ** 2,
  }
}
export const reactions = [
  {
    tex: 'HCl + H2O -> H3O+ + Cl-',
    acid: 'HCl',
    base: 'H2O',
    conjugates: 'Cl-, H3O+',
    why: 'Hydrogen chloride increases hydronium in water. Water accepts the proton.',
  },
  {
    tex: 'NH3 + H2O <=> NH4+ + OH-',
    acid: 'H2O',
    base: 'NH3',
    conjugates: 'OH-, NH4+',
    why: 'Water now donates a proton to ammonia. Hydroxide forms in the solution.',
  },
  {
    tex: 'BF3 + NH3 -> F3B-NH3',
    acid: 'BF3',
    base: 'NH3',
    conjugates: '',
    why: 'Boron accepts a lone pair from nitrogen. This adduct forms without a proton changing hands.',
  },
  {
    tex: 'H2O + H2O <=> H3O+ + OH-',
    acid: 'H2O',
    base: 'H2O',
    conjugates: 'OH-, H3O+',
    why: 'One water molecule donates a proton and another accepts it. Water can play either role.',
  },
]
export function transfer(p: Inputs) {
  const proton = p.example !== 2
  const extent = (Math.min(p.acid, p.base) * p.progress) / 100
  return {
    extent,
    protons: proton ? extent : 0,
    acidLeft: p.acid - extent,
    baseLeft: p.base - extent,
    proton,
  }
}
export function discharge(p: Inputs) {
  const copper = p.solution === 0,
    active = copper && p.anode === 1,
    chloride = p.solution === 2
  const electrons = (p.charge * 1000) / 96485
  const cathode = copper ? 'Copper' : 'Hydrogen'
  const anode = active ? 'Copper dissolves' : chloride ? 'Chlorine' : 'Oxygen'
  return {
    cathode,
    anode,
    active,
    chloride,
    copper,
    electrons,
    cathodeAmount: electrons / 2,
    anodeAmount: electrons / (active || chloride ? 2 : 4),
    reduction: copper ? 'Cu^2+ + 2e- -> Cu' : '2H2O + 2e- -> H2 + 2OH-',
    oxidation: active
      ? 'Cu -> Cu^2+ + 2e-'
      : chloride
        ? '2Cl- -> Cl2 + 2e-'
        : '2H2O -> O2 + 4H+ + 4e-',
  }
}
