import type { Inputs } from '../../framework/contracts'

// A single alternating chain from six diacids and six diamines or diols.
// Rounded molar masses in g/mol. Both routes use a diacid, losing water.
export function condensation(p: Inputs) {
  const acids = Math.ceil((p.links + 1) / 2),
    partners = Math.floor((p.links + 1) / 2)
  const acid = p.kind ? 166 : 146,
    partner = p.kind ? 62 : 116
  const chain = acid * acids + partner * partners - 18 * p.links
  return {
    acids,
    partners,
    chain,
    water: 18 * p.links,
    free: (6 - acids) * acid + (6 - partners) * partner,
    repeat: acid + partner - 36,
  }
}

// Dimensionless spring analogy. All factors are illustrative teaching choices.
export function polymer(p: Inputs, load = p.load) {
  const packing = 1 - p.branch / 200
  const stiffness = (packing + (3 * p.cross) / 100) * (1 - p.heat / 200)
  const strain = load / (4 * stiffness)
  return {
    packing: 100 * packing,
    stiffness,
    strain,
    structure:
      p.cross >= 60
        ? 'Dense network'
        : p.cross
          ? 'Light network'
          : p.branch
            ? 'Branched chains'
            : 'Linear chains',
  }
}

// Track a tagged nitrogen pulse in kg N/ha. All pools are nonnegative.
// Flux order within a day is mineralization, nitrification, uptake, runoff,
// leaching, denitrification and return of plant litter.
export function nitrogen(p: Inputs, day = p.day) {
  let organic = p.source === 1 ? p.dose : 0,
    ammonium = p.source === 0 ? p.dose : 0,
    nitrate = p.source === 2 ? p.dose : 0
  let plants = 0,
    stream = 0,
    ground = 0,
    air = 0
  for (let i = 0; i < day; i++) {
    const released = organic * 0.05
    organic -= released
    ammonium += released
    const converted = ammonium * 0.16
    ammonium -= converted
    nitrate += converted
    const uptake = nitrate * p.cover * 0.0018
    nitrate -= uptake
    plants += uptake
    const runoff = nitrate * p.rain * 0.0016 * (1 - p.cover * 0.008)
    nitrate -= runoff
    stream += runoff
    const leached = nitrate * p.rain * 0.0012
    nitrate -= leached
    ground += leached
    const gas = nitrate * 0.012
    nitrate -= gas
    air += gas
    const litter = plants * 0.012
    plants -= litter
    organic += litter
  }
  return { organic, ammonium, nitrate, plants, stream, ground, air, water: stream + ground }
}

const sigma = 5.670374419e-8
// One grey atmospheric layer, transparent to sunlight. Radiative equilibrium.
// In mixture mode the students assign optical depths, not concentrations.
// Independent transmissions multiply, so absorption saturates below 100%.
export function absorptionOf(p: Inputs) {
  return p.mixture ? -100 * Math.expm1(-(p.carbon + p.methane + p.vapour)) : p.absorption
}
export function climate(p: Inputs, absorption = absorptionOf(p)) {
  const incoming = p.solar / 4,
    reflected = (incoming * p.albedo) / 100
  const absorbed = incoming - reflected,
    epsilon = absorption / 100
  const surface = absorbed / (1 - epsilon / 2)
  const back = (surface * epsilon) / 2,
    window = surface * (1 - epsilon)
  const kelvin = (surface / sigma) ** 0.25
  return {
    reflected,
    absorbed,
    surface,
    back,
    window,
    kelvin,
    celsius: kelvin - 273.15,
    warming: kelvin - (absorbed / sigma) ** 0.25,
  }
}

// Equivalent acid load after oxidation, in micromoles. Ideal strong-acid
// dilution with a fixed background acidity and no additional buffering.
export function atmosphere(p: Inputs, time = p.time) {
  const converted = 1 - Math.exp(-time / 4)
  const acid = (2 * p.sulfur + p.nitrogen) * converted
  const ph = -Math.log10(10 ** -5.6 + (acid * 1e-6) / p.litres)
  // Separate normalized photochemical scenarios. These curves are qualitative.
  const light = p.sun / 100
  const ozone = 100 * Math.exp((-p.catalyst / 100) * light * time * 0.16)
  const smog = 100 * (1 - Math.exp((((-p.nitrogen / 100) * p.voc) / 100) * light * time * 0.25))
  return { acid, ph, ozone, smog }
}
