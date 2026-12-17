import type { Inputs } from '../../framework/contracts'
export function pressure({ density, gravity, atmosphere, level }: Inputs) {
  if (
    ![density, gravity, atmosphere].every((x) => Number.isFinite(x) && x > 0) ||
    !Number.isFinite(level)
  )
    throw RangeError('Invalid manometer')
  const gauge = density * gravity * level
  return { gauge, absolute: atmosphere + gauge }
}
