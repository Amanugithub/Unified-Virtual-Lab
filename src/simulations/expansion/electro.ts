import type { Inputs } from '../../framework/contracts'
export const metals = [
  ['Na', 1],
  ['Mg', 2],
  ['Al', 3],
  ['Ca', 2],
  ['K', 1],
] as const
export const nonmetals = [
  ['Cl', 1],
  ['O', 2],
  ['N', 3],
  ['F', 1],
  ['S', 2],
] as const
function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a
}
export function ionic(p: Inputs) {
  const [a, x] = metals[p.metal],
    [b, y] = nonmetals[p.nonmetal]
  const positive = y / gcd(x, y),
    negative = x / gcd(x, y)
  const given = x * p.positive,
    needed = y * p.negative
  const balanced = given === needed
  const formula = a + (positive === 1 ? '' : positive) + b + (negative === 1 ? '' : negative)
  return {
    a,
    b,
    x,
    y,
    positive,
    negative,
    given,
    needed,
    balanced,
    formula,
    net: given - needed,
    conducts: balanced && !!p.molten,
  }
}
export const electrodes = [
  { symbol: 'Zn', charge: 2, standard: -0.76 },
  { symbol: 'Cu', charge: 2, standard: 0.34 },
  { symbol: 'Ag', charge: 1, standard: 0.8 },
  { symbol: 'Mg', charge: 2, standard: -2.37 },
]
export function cell(p: Inputs) {
  const a = electrodes[p.left],
    b = electrodes[p.right]
  const reduction = (standard: number, charge: number, concentration: number) =>
    standard + (0.05916 * Math.log10(concentration)) / charge
  const e1 = reduction(a.standard, a.charge, p.ca),
    e2 = reduction(b.standard, b.charge, p.cb)
  const difference = e2 - e1
  const n = (a.charge * b.charge) / gcd(a.charge, b.charge)
  const voltage = Math.abs(difference)
  const positive = difference > 0 ? 'Right' : difference < 0 ? 'Left' : 'Neither'
  return {
    a,
    b,
    e1,
    e2,
    difference,
    voltage,
    positive,
    n,
    active: !p.bridge && voltage > 1e-10,
    free: -n * 96.485 * voltage,
  }
}
