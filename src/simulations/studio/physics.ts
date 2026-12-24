import type { Inputs } from '../../framework/contracts'
import { masses } from './masses'
export const rad = Math.PI / 180
export function rotor(p: Inputs, t = p.time) {
  const I = p.mass * p.radius ** 2 * [0.5, 1, 1 / 3][p.shape] + p.load * p.arm ** 2
  const torque = p.force * p.arm * (p.angle % 180 === 0 ? 0 : Math.sin(p.angle * rad))
  const alpha = torque / I,
    omega = p.start + alpha * t
  return {
    I,
    torque,
    alpha,
    omega,
    theta: p.start * t + (alpha * t * t) / 2,
    energy: (I * omega ** 2) / 2,
  }
}
export function machine(p: Inputs, angle = p.angle) {
  const k = p.turns * p.area * 0.0001 * p.field * (p.reverse ? -1 : 1),
    omega = (p.rpm * Math.PI) / 30
  const sine = angle % 180 === 0 ? 0 : Math.sin(angle * rad)
  const emf = k * omega * sine,
    torque = k * p.current * (p.split ? sine : Math.abs(sine))
  return {
    flux: angle % 180 === 90 ? 0 : k * Math.cos(angle * rad),
    emf,
    torque,
    peak: Math.abs(k * omega),
    frequency: p.rpm / 60,
  }
}
export function capacitor(p: Inputs, t = p.time) {
  // cm², mm, nF, megaohms and milliseconds
  const first = (0.00088541878128 * p.area * p.k) / p.gap
  const c =
    p.network === 0
      ? first
      : p.network === 1
        ? first + p.second
        : (first * p.second) / (first + p.second)
  const tau = c * p.resistance
  const decay = Math.exp(-t / tau),
    v = p.volts * (p.discharge ? decay : 1 - decay)
  const q = c * v
  return {
    first,
    c,
    tau,
    v,
    q,
    current: ((p.discharge ? -1 : 1) * p.volts * decay) / p.resistance,
    energy: (q * v) / 2,
    v1: p.network === 2 ? q / first : v,
  }
}
export function nucleus(z: number, n: number) {
  const mass = masses[z + '-' + n]
  if (!mass) return null
  const defect = z * masses['1-0'] + n * 1.00866491606 - mass
  const binding = defect * 931.494
  return { mass, defect, binding, per: binding / (z + n) }
}
export function carriers(p: Inputs, v = p.bias) {
  // Fully ionised, non-degenerate material at fixed temperature. Densities in units of ni.
  const majority = (p.doping + Math.sqrt(p.doping ** 2 + 4)) / 2
  const electrons = p.type ? 1 / majority : majority,
    holes = 1 / electrons
  const current = p.saturation * 1e-6 * Math.expm1(v / (0.02585 * p.ideality))
  return { electrons, holes, current }
}

// A single air capacitor is charged to V before insertion. Strips of dielectric
// spanning the full gap share a voltage with the remaining air-filled area.
export function dielectric(p: Inputs, fraction = p.fill / 100, isolated = p.study === 2) {
  const air = capacitor({ ...p, k: 1, network: 0 }).first
  const c = air * (1 + fraction * (p.k - 1))
  const q = (isolated ? air : c) * p.volts
  const v = q / c
  return {
    air,
    c,
    q,
    v,
    field: v / p.gap,
    energy: (q * v) / 2,
    delta: (q * v - air * p.volts ** 2) / 2,
  }
}
