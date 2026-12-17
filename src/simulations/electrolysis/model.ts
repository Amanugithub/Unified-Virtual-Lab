import type { Inputs } from '../../framework/contracts'
export const faraday = 96500
export const metals = [
  { name: 'Silver', symbol: 'Ag', ion: 'Ag⁺', z: 1, molar: 108, color: '#697d98' },
  { name: 'Copper', symbol: 'Cu', ion: 'Cu²⁺', z: 2, molar: 63.5, color: '#b6542b' },
]
export function deposit({ metal, current, seconds }: Inputs) {
  const element = metals[metal]
  if (!element || ![current, seconds].every((n) => Number.isFinite(n) && n >= 0))
    throw RangeError('Invalid electrolysis settings')
  const charge = current * seconds
  const electrons = charge / faraday
  return { element, charge, electrons, mass: (electrons * element.molar) / element.z }
}
