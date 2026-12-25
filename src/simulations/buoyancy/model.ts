import type { Inputs } from '../../framework/contracts'
export function inferDensity(air: number, immersed: number, liquid: number) {
  if (air <= 0 || immersed < 0 || immersed >= air || liquid <= 0)
    throw RangeError('Invalid balance readings')
  return (liquid * air) / (air - immersed)
}
export function balance({ mass, volume, density, gravity, mode, immersion = 100 }: Inputs) {
  if ([mass, volume, density, gravity].some((v) => !Number.isFinite(v) || v <= 0))
    throw RangeError('Positive inputs required')
  const weight = mass * gravity
  const air = mode === 0,
    free = mode === 2
  const capacity = density * volume
  // Decimal inputs and their product can round in opposite directions.
  const neutral = Math.abs(mass - capacity) <= 2 * Number.EPSILON * Math.max(mass, capacity)
  const floats = !neutral && mass < capacity
  if (mode === 3 && (!Number.isFinite(immersion) || immersion < 0 || immersion > 100))
    throw RangeError('Submerged percentage outside 0–100')
  const fraction = air ? 0 : mode === 3 ? immersion / 100 : free && floats ? mass / capacity : 1
  const displaced = fraction * volume
  const displacedMass = density * displaced
  const level = Math.abs(mass - displacedMass) <= 2 * Number.EPSILON * Math.max(mass, displacedMass)
  const buoyancy = level ? weight : displacedMass * gravity
  const restraint = free ? 0 : Math.max(0, buoyancy - weight)
  const tension = free ? null : Math.max(0, weight - buoyancy)
  const apparent = tension === null ? null : tension / gravity
  const inferred =
    mode === 1 && apparent !== null && apparent > 0 && apparent < mass
      ? inferDensity(mass, apparent, density)
      : null
  const status = air
    ? 'In air'
    : mode === 3
      ? restraint
        ? 'Hold down · slack'
        : level
          ? 'Balanced · slack'
          : 'Held at depth'
      : free
        ? floats
          ? 'Floating'
          : neutral
            ? 'Neutral'
            : 'Sinking'
        : floats
          ? 'Slack · rises on release'
          : tension === 0
            ? 'Neutral · slack'
            : 'Suspended'
  return {
    weight,
    restraint,
    displaced,
    buoyancy,
    tension,
    apparent,
    inferred,
    status,
    fraction: displaced / volume,
  }
}
