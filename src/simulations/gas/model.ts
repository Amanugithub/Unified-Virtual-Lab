import type { Inputs } from '../../framework/contracts'
export const R = 8.314
export function gas({ volume, temperature, mode }: Inputs) {
  if (!(volume > 0 && temperature > 0))
    throw RangeError('Use positive absolute temperature and volume')
  const pressure = (R * (mode === 1 ? 300 : temperature)) / volume / 1000
  const actual = mode === 1 ? (volume * temperature) / 300 : volume
  return { pressure, actual }
}
