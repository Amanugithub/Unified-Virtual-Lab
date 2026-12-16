import type { Inputs } from '../../framework/contracts'
export const R = 8.314
export function gas({ volume, temperature, mode }: Inputs) {
  if (!(volume > 0 && temperature > 0))
    throw RangeError('Use positive absolute temperature and volume')
  const pressure = (R * (mode === 0 ? temperature : 300)) / volume / 1000
  const actual = mode === 0 ? volume : (volume * temperature) / 300
  return { pressure, actual }
}
