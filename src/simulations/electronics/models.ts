import type { Inputs } from '../../framework/contracts'

// Step response of a 100 Ω coil with a fixed 20 ms time constant.
// The cutaway uses an illustrative pickup threshold and a 24 ms spring return.
export function relay(p: Inputs, ms = p.ms) {
  const limit = (p.power * p.volts) / 100,
    drive = p.turns * limit,
    threshold = 12 * p.gap
  const pickup = drive > threshold ? -20 * Math.log1p(-threshold / drive) : null
  const cycle = (pickup ?? 0) + 24
  const repeating = p.device === 1 && pickup !== null
  const strikes = repeating ? Math.floor(ms / cycle) : 0
  const phase = ms - strikes * cycle
  const pulled = pickup !== null && phase >= pickup
  const open = repeating && pulled
  const current = open ? 0 : limit * -Math.expm1(-phase / 20)
  const travel = open
    ? Math.cos(((phase - pickup!) * Math.PI) / 48) ** 2
    : Math.min(1, ((p.turns * current) / threshold) ** 2)
  return {
    current: current * 1000,
    ampTurns: current * p.turns,
    threshold,
    pickup,
    travel,
    pulled,
    open,
    strikes: strikes + Number(open),
    frequency: repeating ? 1000 / cycle : 0,
    lamp: !p.device && pulled,
  }
}

// Constant forward voltage or a reverse photocurrent source. The clamp
// has a separate parallel load, both currents are in mA.
export function diode(p: Inputs, volts = p.volts) {
  const drop = [1.9, 2.2, 3.1][p.color]
  const clamp = p.mode === 2
  const photo = p.mode === 1
  const unloaded = (volts * p.load) / (p.load + p.ohms)
  const output = clamp
    ? Math.min(p.limit, unloaded)
    : photo
      ? Math.min(volts, p.light * 0.00002 * p.ohms)
      : p.reverse
        ? 0
        : Math.max(0, volts - drop)
  const supply = (1000 * (clamp ? volts - output : output)) / p.ohms
  const current = clamp ? (unloaded > p.limit ? supply - (1000 * output) / p.load : 0) : supply
  const state = clamp
    ? unloaded > p.limit
      ? 'Clamping'
      : 'Below threshold'
    : photo
      ? !p.light
        ? 'Dark'
        : output === volts
          ? 'Supply limited'
          : 'Sensing'
      : p.reverse
        ? 'Reverse blocked'
        : current > 20
          ? 'Above 20 mA'
          : current
            ? 'Emitting'
            : 'Below threshold'
  return {
    drop,
    output,
    supply,
    current,
    state,
    power: current * (clamp ? p.limit : photo ? volts - output : drop),
  }
}

// A peak resets the capacitor voltage independently of earlier history.
// Run one warm-up cycle before sampling the periodic steady state.
export function rectify(p: Inputs) {
  const n = 300,
    dt = 1 / (p.hz * n),
    decay = p.cap ? Math.exp(-dt / (p.load * p.cap * 1e-6)) : 0
  const loss = p.drop * (p.bridge ? 2 : 1)
  let held = 0
  const trace = Array.from({ length: 3 * n + 1 }, (_, i) => {
    const input = i % (n / 2) === 0 ? 0 : p.peak * Math.sin((2 * Math.PI * (i % n)) / n)
    const blocked = p.bridge && (p.fault === 1 ? input > 0 : p.fault === 2 && input < 0)
    const raw = blocked ? 0 : Math.max(0, (p.bridge ? Math.abs(input) : input) - loss)
    const charging = raw > 0 && raw >= held * decay
    const rising = raw > held
    held = Math.max(raw, held * decay)
    return { input, raw, output: held, charging, rising, time: (i - n) * dt * 1000 }
  }).slice(n)
  const samples = trace.slice(0, n).map((t) => t.output)
  const mean = samples.reduce((s, v) => s + v, 0) / n
  const ripple = Math.max(...samples) - Math.min(...samples)
  return {
    mean,
    ripple,
    trace,
    frequency: p.hz * (p.bridge && !p.fault ? 2 : 1),
    period: 1000 / p.hz,
    sample: (cycle: number) => trace[Math.round(cycle * n)],
  }
}

// Common emitter, magnitudes except for voltage and signed input drive.
// µA × kΩ / 1000 gives V. Output is measured from emitter to collector.
export function transistor(p: Inputs, phase = p.phase) {
  const drive = p.bias + p.swing * Math.sin((phase * Math.PI) / 180)
  const base = Math.max(0, drive)
  const ceiling = (p.supply - 0.2) / p.resistance
  const collector = Math.min((p.beta * base) / 1000, ceiling)
  const vce = (p.supply - collector * p.resistance) * (p.pnp ? -1 : 1)
  const state = base === 0 ? 'Cutoff' : collector >= ceiling ? 'Saturation' : 'Active'
  return {
    drive,
    base,
    collector,
    emitter: collector + base / 1000,
    vce,
    state,
    threshold: (1000 * ceiling) / p.beta,
  }
}

export const sources = [
  { name: 'Alkaline', emf: 1.55, slope: 0.55, resistance: 0.16 },
  { name: 'Rechargeable NiMH', emf: 1.35, slope: 0.25, resistance: 0.06 },
  { name: 'Hydrogen fuel cell', emf: 1, resistance: 0.12, slope: 0 },
]
// Constant-current discharge. A finite H₂ reservoir feeds an ideal acid fuel cell.
// Faraday's law gives two moles of electrons per mole of hydrogen.
export function discharge(p: Inputs, hours = p.hours) {
  const cell = sources[p.kind],
    fuel = p.kind === 2
  const capacity = fuel ? (p.hydrogen * 0.001 * 2 * 96485) / 3600 : p.capacity
  const runtime = capacity / p.amps
  const used = Math.min(hours * p.amps, capacity)
  const remaining = Math.max(0, capacity - used)
  const empty = hours >= runtime
  const start = cell.emf - p.amps * cell.resistance
  const volts = empty ? 0 : p.cells * (start - (cell.slope * used) / capacity)
  const energy = p.cells * used * (start - (cell.slope * used) / (2 * capacity))
  const consumed = fuel ? (used * 3600 * 1000) / (2 * 96485) : 0
  return {
    finalVoltage: p.cells * (start - cell.slope),
    runtime,
    volts,
    energy,
    power: volts * p.amps,
    remaining: empty ? 0 : (100 * remaining) / capacity,
    consumed,
    empty,
  }
}
