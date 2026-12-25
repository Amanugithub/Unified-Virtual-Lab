import type { Inputs } from '../../framework/contracts'
export function metal(p: Inputs, temp = p.temp) {
  const rho = [1.68, 2.82, 9.71][p.kind] * (1 + [0.00393, 0.00403, 0.005][p.kind] * (temp - 20))
  const resistance = (rho * 0.01 * p.length) / p.area
  return { rho, resistance, current: p.volts / resistance }
}
// Electroneutrality for equimolar monovalent salts, including water autoionisation.
export function salt(p: Inputs, c = p.c) {
  const ka = p.kind === 1 || p.kind === 3 ? 10 ** -p.pka : 0
  const kb = p.kind === 2 || p.kind === 3 ? 10 ** -p.pkb : 0
  const ions = (ph: number) => {
    const h = 10 ** -ph,
      oh = 1e-14 / h
    const acid = ka ? (c * h) / (ka + h) : 0,
      base = kb ? (c * oh) / (kb + oh) : 0
    return { h, oh, acid, base, residual: h - oh + acid - base }
  }
  let lo = 0,
    hi = 14
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (ions(mid).residual > 0) lo = mid
    else hi = mid
  }
  const ph = (lo + hi) / 2
  return { ph, ...ions(ph) }
}
export function conduct(p: Inputs, c = p.c) {
  const alpha = p.kind === 2 ? 2 / (1 + Math.sqrt(1 + (4 * c) / 1.8e-5)) : p.kind === 3 ? 0 : 1
  // Limiting molar conductivities in S cm²/mol. Cell geometry in cm.
  const k = [126.4, 426, 390.5, 0][p.kind] * c * alpha
  const conductance = (k * p.area) / p.gap
  return { alpha, k, conductance, current: p.volts * conductance }
}
// Reduction of permanganate or dichromate in acid, paired with Fe(II) oxidation.
export function redox(p: Inputs) {
  const n = p.kind ? 2 : 1,
    o = p.kind ? 7 : 4,
    charge = p.kind ? 2 : 1,
    e = 2 * o - charge - n * (p.kind ? 3 : 2)
  const oxygen = o * p.oxidant - p.water,
    hydrogen = p.protons - 2 * p.water
  const imbalance = -charge * p.oxidant + p.protons - p.iron - (p.kind ? 3 : 2) * n * p.oxidant
  return {
    e,
    n,
    o,
    oxygen,
    hydrogen,
    imbalance,
    transfer: p.iron - e * p.oxidant,
    balanced: !oxygen && !hydrogen && !imbalance,
  }
}
// Antoine coefficients for water (1–100 °C) and ethanol (0–78 °C), mmHg.
export function vapor(p: Inputs, temp = p.temp) {
  const [a, b, c] = p.kind ? [8.20417, 1642.89, 230.3] : [8.07131, 1730.63, 233.426]
  const pressure = 0.133322368 * 10 ** (a - b / (c + temp))
  const boiling = b / (a - Math.log10(p.external / 0.133322368)) - c
  return { pressure, boiling, boils: pressure >= p.external }
}
export function wash(p: Inputs, dose = p.dose) {
  const precipitate = p.kind ? 0 : Math.min(dose, 2 * p.hardness)
  const free = dose - precipitate,
    excess = Math.max(0, free - p.cmc)
  const fraction = 1 - Math.exp((-0.025 * excess * p.time) / p.oil)
  return { precipitate, free, excess, fraction, removed: p.oil * fraction }
}

// In alkaline medium permanganate is reduced to MnO2 and sulfite oxidised to sulfate.
export function alkaline(p: Inputs) {
  const { oxidant: m, sulfite: s, water: w, hydroxide: h } = p
  const oxygen = 2 * m - s + w - h,
    hydrogen = 2 * w - h,
    imbalance = h - m
  return {
    oxygen,
    hydrogen,
    imbalance,
    needed: 3 * m,
    supplied: 2 * s,
    balanced: oxygen === 0 && hydrogen === 0 && imbalance === 0,
  }
}
// Initially evacuated rigid vessel, excess liquid, constant temperature.
// Condensation is proportional to vapor pressure, evaporation is constant.
export function headspace(p: Inputs, t = p.elapsed) {
  const saturation = vapor(p).pressure
  const ratio = Math.exp(-t / (10 * p.volume))
  const pressure = saturation * (1 - ratio)
  const moles = (pressure * p.volume) / (8.314462618 * (273.15 + p.temp))
  return { pressure, moles, relative: 1 - ratio }
}
