import type { Inputs } from '../../framework/contracts'
import type { V } from './Rotate'
export type Atom = { kind: 'C' | 'H' | 'O'; pos: V; parent: number }
const stems = ['', 'meth', 'eth', 'prop', 'but', 'pent', 'hex']
const directions: V[] = [
  [Math.sqrt(2 / 3), 1 / Math.sqrt(3), 0],
  [-Math.sqrt(2 / 3), 1 / Math.sqrt(3), 0],
  [0, -1 / Math.sqrt(3), Math.sqrt(2 / 3)],
  [0, -1 / Math.sqrt(3), -Math.sqrt(2 / 3)],
]
export function molecule({ carbon, site, ether }: Inputs) {
  const position = Math.min(site, carbon - ether)
  const loc = Math.min(position, carbon + 1 - ether - position)
  const name = ether
    ? (carbon - loc >= 3 ? '1-' : '') + stems[loc] + 'oxy' + stems[carbon - loc] + 'ane'
    : carbon === 2
      ? 'ethanol'
      : stems[carbon] + 'an-' + loc + '-ol'
  const atoms: Atom[] = []
  const n = carbon + ether
  for (let i = 0; i < n; i++) {
    atoms.push({
      kind: ether && i === position ? 'O' : 'C',
      parent: i - 1,
      pos: [i * Math.sqrt(2 / 3), (i % 2) / Math.sqrt(3), 0],
    })
  }
  function attach(parent: number, kind: Atom['kind'], dir: number, sign: number) {
    const size = kind === 'H' ? 0.7 : 0.94
    const pos = atoms[parent].pos.map((v, k) => v + sign * size * directions[dir][k]) as V
    return atoms.push({ parent, kind, pos }) - 1
  }
  for (let i = 0; i < n; i++) {
    if (atoms[i].kind === 'O') continue
    const sign = i % 2 ? -1 : 1
    for (const d of [0, 1, 2, 3]) {
      if ((i > 0 && d === (i % 2 ? 0 : 1)) || (i < n - 1 && d === (i % 2 ? 1 : 0))) continue
      if (!ether && position === i + 1 && d === 2) attach(attach(i, 'O', 2, sign), 'H', 3, -sign)
      else attach(i, 'H', d, sign)
    }
  }
  const center = [0, 1, 2].map((j) => atoms.reduce((s, a) => s + a.pos[j], 0) / atoms.length)
  for (const a of atoms) a.pos = a.pos.map((v, i) => v - center[i]) as V
  const scale = 137 / Math.max(...atoms.map((a) => Math.hypot(...a.pos)))
  return {
    name,
    atoms,
    scale,
    position,
    loc,
    formula: 'C' + carbon + 'H' + (2 * carbon + 2) + 'O',
    family: ether ? 'Ether' : loc === 1 ? 'Primary alcohol' : 'Secondary alcohol',
  }
}
