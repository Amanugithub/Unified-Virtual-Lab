import type { Inputs } from '../../framework/contracts'
export function inferDensity(air: number, immersed: number, liquid: number) {
  if (air <= 0 || immersed < 0 || immersed >= air || liquid <= 0)
    throw RangeError('Invalid balance readings')
  return (liquid * air) / (air - immersed)
}
export function balance({ mass, volume, density, gravity, mode }: Inputs) {
  if ([mass, volume, density, gravity].some((v) => !Number.isFinite(v) || v <= 0))
    throw RangeError('Positive inputs required')
  const weight = mass * gravity
  const air = mode === 0,
    free = mode === 2
  const floats = mass < density * volume
  const displaced = air ? 0 : free && floats ? mass / density : volume
  const buoyancy = free && floats ? weight : displaced * density * gravity
  const tension = free ? null : Math.max(0, weight - buoyancy)
  const apparent = tension === null ? null : tension / gravity
  const inferred =
    mode === 1 && apparent !== null && apparent > 0 && apparent < mass
      ? inferDensity(mass, apparent, density)
      : null
  const status = air
    ? 'In air'
    : free
      ? floats
        ? 'Floating'
        : mass === density * volume
          ? 'Neutral'
          : 'Sinking'
      : floats
        ? 'Slack · rises on release'
        : tension === 0
          ? 'Neutral · slack'
          : 'Suspended'
  return {
    weight,
    displaced,
    buoyancy,
    tension,
    apparent,
    inferred,
    status,
    fraction: displaced / volume,
  }
}
