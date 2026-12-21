const h = 6.63e-34,
  c = 3e8
export function energy(n: number) {
  if (!Number.isInteger(n) || n < 1) throw RangeError('Choose a positive integer level')
  return -2.18e-18 / (n * n)
}
export function transition(from: number, to: number) {
  const change = energy(to) - energy(from)
  const photon = Math.abs(change)
  const wavelength = photon ? ((h * c) / photon) * 1e9 : null
  const region =
    wavelength === null
      ? 'No line'
      : wavelength < 380
        ? 'Ultraviolet'
        : wavelength > 750
          ? 'Infrared'
          : 'Visible'
  const direction = change === 0 ? 'No transition' : change < 0 ? 'Emission' : 'Absorption'
  return { change, photon: photon || null, wavelength, region, direction }
}
export const series = ['Lyman', 'Balmer', 'Paschen', 'Brackett']
export function lines(lower: number) {
  return Array.from({ length: 6 - lower }, (_, i) => {
    const upper = lower + i + 1
    return { upper, wavelength: transition(upper, lower).wavelength! }
  })
}
