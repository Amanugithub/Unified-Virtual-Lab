import type { Inputs } from '../../framework/contracts'
export const reactions = [
  { name: 'Haber', formula: 'N2 + 3H2 <=> 2NH3', species: ['N₂', 'H₂', 'NH₃'], a: 1, b: 3 },
  { name: 'Contact', formula: '2SO2 + O2 <=> 2SO3', species: ['SO₂', 'O₂', 'SO₃'], a: 2, b: 1 },
]
// The residual is monotone on the interval where all mole amounts are nonnegative.
// Cross multiplication avoids division by a vanishing reactant at either endpoint.
export function equilibrium(p: Inputs, volume = p.volume) {
  const reaction = reactions[p.kind],
    { a, b } = reaction
  const initial = [p.left, p.right, p.product]
  const residual = (x: number) =>
    ((p.product + 2 * x) / volume) ** 2 -
    p.constant * ((p.left - a * x) / volume) ** a * ((p.right - b * x) / volume) ** b
  let low = -p.product / 2,
    high = Math.min(p.left / a, p.right / b)
  for (let i = 0; i < 55; i++) {
    const mid = (low + high) / 2
    if (residual(mid) > 0) high = mid
    else low = mid
  }
  const extent = Math.abs(low + high) < 1e-12 ? 0 : (low + high) / 2
  const change = [-a * extent, -b * extent, 2 * extent]
  const final = initial.map((n, i) => n + change[i])
  const quotient = (p.product / volume) ** 2 / ((p.left / volume) ** a * (p.right / volume) ** b)
  return { initial, change, final, extent, quotient, reaction }
}

// Stoichiometric comparison at a fixed electron budget, in mol of electrons.
// Both electrodes share the same productive charge fraction.
export function cell(p: Inputs, charge = p.charge) {
  const used = (charge * p.efficiency) / 100
  const aluminium = p.kind === 0
  const metal = aluminium ? used / 3 : 0
  const gas = used / (aluminium ? 4 : 2)
  const usefulMass = aluminium ? metal * 27 : used * 40
  const energy = (charge * 96485 * p.voltage) / 3600000
  return {
    metal,
    gas,
    hydrogen: aluminium ? 0 : gas,
    alkali: aluminium ? 0 : used,
    usefulMass,
    energy,
    loss: charge - used,
  }
}

// A prescribed fraction of the initially soluble gas is absorbed on contact.
// The liquid response lags the equilibrium volume from Boyle's law. This is
// a normalized two-stage response, not a prediction of flow or pH.
export function fountain(p: Inputs, time = p.time) {
  const fraction = p.ammonia / 100
  const t = time / 3
  const dissolved = fraction * (1 - Math.exp(-t))
  const head = p.lift
  const capacity = Math.max(0, 1 - (100 * (1 - dissolved)) / (100 - head))
  const fill = p.vent ? 0 : capacity * (1 - Math.exp(-t))
  const pressure = p.vent ? 100 : (100 * (1 - dissolved)) / (1 - fill)
  const drive = Math.max(0, 100 - head - pressure)
  return { dissolved: 100 * dissolved, fill: 100 * fill, pressure, drive }
}

// Steady-state Solvay material balance in mol per cycle. Carbon dioxide
// from bicarbonate decomposition returns to carbonation. Fresh ammonia
// replaces the portion lost from the recovery loop.
export function solvay(p: Inputs, salt = p.salt) {
  const extent = Math.min(salt / 2, p.stone)
  const recovered = (2 * extent * p.recycle) / 100
  return {
    extent,
    soda: 106 * extent,
    chloride: 111 * extent,
    bicarbonate: 2 * extent,
    recovered,
    makeup: 2 * extent - recovered,
    saltLeft: salt - 2 * extent,
    stoneLeft: p.stone - extent,
  }
}

export const lines = [
  {
    name: 'Glass',
    feed: 'Silica and carbonates',
    product: 'Glass',
    steps: ['Mix', 'Melt', 'Shape', 'Anneal'],
    loss: (0.2 * 44) / 100 + (0.1 * 44) / 106,
    notes: [
      'Combine silica, limestone and soda ash with cullet.',
      'Carbonates release carbon dioxide as the molten silicate forms.',
      'Shape the melt while it can still flow.',
      'Controlled cooling reduces internal stresses.',
    ],
  },
  {
    name: 'Ceramics',
    feed: 'Wet clay',
    product: 'Ceramic',
    steps: ['Mix', 'Form', 'Dry', 'Fire'],
    loss: 0.2,
    notes: [
      'Water helps clay particles move past each other.',
      'Form the wet body before it dries.',
      'Free water leaves the shaped clay.',
      'Firing bonds particles into a rigid ceramic.',
    ],
  },
  {
    name: 'Cement',
    feed: 'Limestone and clay',
    product: 'Cement',
    steps: ['Grind', 'Calcine', 'Clinker', 'Finish'],
    loss: (0.75 * 44) / 100,
    notes: [
      'Grind and blend limestone with clay.',
      'Calcium carbonate loses carbon dioxide to form calcium oxide.',
      'Calcium oxide reacts with silicates to form clinker.',
      'Grind clinker with gypsum to control setting.',
    ],
  },
]
export function factory(p: Inputs, feed = p.feed) {
  const line = lines[p.kind]
  const cullet = p.kind === 0 ? (feed * p.cullet) / 100 : 0
  const loss = (feed - cullet) * line.loss
  const gypsum = p.kind === 2 ? ((feed - loss) * p.gypsum) / 100 : 0
  const left = feed - loss + gypsum
  const product = (left * p.quality) / 100
  return {
    line,
    cullet,
    loss,
    gypsum,
    product,
    reject: left - product,
    current: feed - (p.stage >= (p.kind === 1 ? 2 : 1) ? loss : 0) + (p.stage === 3 ? gypsum : 0),
  }
}
