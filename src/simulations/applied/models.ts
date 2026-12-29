import type { Inputs } from '../../framework/contracts'
export const bands = [
  'Black',
  'Brown',
  'Red',
  'Orange',
  'Yellow',
  'Green',
  'Blue',
  'Violet',
  'Grey',
  'White',
]
export const paint = [
  '#191f26',
  '#854934',
  '#d33c40',
  '#f58234',
  '#ffd348',
  '#21864a',
  '#2860c2',
  '#8346ad',
  '#898c8d',
  '#fff',
]
export const lamps = [
  ['LED', 10],
  ['Fluorescent', 15],
  ['Filament', 60],
] as const
export function household(p: Inputs, hours = p.hours) {
  const watts = lamps[p.lamp][1],
    energy = (watts * p.count * hours * 30) / 1000
  const ohms = (10 * (p.first + 1) + p.second) * 10 ** p.power
  const tolerance = p.ring ? 0.1 : 0.05
  return {
    watts,
    energy,
    cost: energy * p.price,
    efficacy: 800 / watts,
    ohms,
    low: ohms * (1 - tolerance),
    high: ohms * (1 + tolerance),
  }
}
// Mass difference rounded to 0.002388 u. Opposite reaction, opposite Q.
// Event count scales the total energy, never the energy of one photon.
export function nuclear(p: Inputs) {
  const delta = (p.reverse ? -1 : 1) * 0.002388
  const q = delta * 931.5
  return {
    delta,
    q,
    total: p.events * q,
    joules: p.events * q * 1.602176634e-13,
    correct: p.answer === (p.reverse ? 2 : 1),
  }
}
// Relative photon counts, normalized to 256 per step at unit distance.
export function detector(p: Inputs, distance = p.distance) {
  const rate = (256 / distance ** 2) * 2 ** -p.layers
  return { rate, expected: rate * p.time, percent: (100 * rate) / 256 }
}
// Fictional classroom schedule. Only the slice inside each band is taxed.
export function budget(p: Inputs, gross = p.gross) {
  const taxable = Math.max(0, gross - p.deduction)
  const tiers = [0, 2000, 5000, 10000].map((lower, i) => {
    const upper = [2000, 5000, 10000, Infinity][i]
    const rate = [0, 10, 20, p.top][i]
    const amount = Math.max(0, Math.min(upper, taxable) - lower)
    return { lower, upper, rate, amount, tax: (amount * rate) / 100 }
  })
  const direct = tiers.reduce((sum, t) => sum + t.tax, 0)
  const net = gross - direct,
    indirect = (p.basket * p.sales) / 100
  return {
    tiers,
    taxable,
    direct,
    net,
    indirect,
    remaining: net - p.basket - indirect,
    effective: gross ? (100 * direct) / gross : 0,
    marginal: tiers.find((t) => taxable < t.upper)!.rate,
  }
}
export const routes = [
  {
    name: 'Iron · carbon monoxide',
    eq: 'Fe2O3 + 3CO -> 2Fe + 3CO2',
    input: 244,
    target: 112,
    product: 'Iron',
    other: 'Carbon dioxide',
  },
  {
    name: 'Iron · hydrogen',
    eq: 'Fe2O3 + 3H2 -> 2Fe + 3H2O',
    input: 166,
    target: 112,
    product: 'Iron',
    other: 'Water',
  },
  {
    name: 'Lime · decomposition',
    eq: 'CaCO3 -> CaO + CO2',
    input: 100,
    target: 56,
    product: 'Calcium oxide',
    other: 'Carbon dioxide',
  },
  {
    name: 'Lime · hydration',
    eq: 'CaO + H2O -> Ca(OH)2',
    input: 74,
    target: 74,
    product: 'Calcium hydroxide',
    other: 'None',
  },
]
export function economy(p: Inputs, yieldPct = p.yieldPct) {
  const route = routes[p.route],
    share = route.target / route.input
  const theoretical = p.feed * share,
    recovered = (theoretical * yieldPct) / 100
  return {
    route,
    percent: share * 100,
    theoretical,
    recovered,
    byproduct: p.feed - theoretical,
    unrecovered: theoretical - recovered,
    efficiency: share * yieldPct,
  }
}
