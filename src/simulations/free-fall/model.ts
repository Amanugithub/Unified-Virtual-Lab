export function trajectory(height: number, velocity: number, gravity: number) {
  if (![height, velocity, gravity].every(Number.isFinite) || height <= 0 || gravity <= 0)
    throw RangeError('Invalid initial conditions')
  const speed = Math.sqrt(velocity ** 2 + 2 * gravity * height)
  const duration = velocity < 0 ? (2 * height) / (speed - velocity) : (velocity + speed) / gravity
  const peak = height + Math.max(0, velocity) ** 2 / (2 * gravity)
  function sample(seconds: number) {
    if (!Number.isFinite(seconds)) throw RangeError('Invalid time')
    const t = Math.min(duration, Math.max(0, seconds))
    return {
      t,
      y: t === duration ? 0 : Math.max(0, height + velocity * t - (gravity * t * t) / 2),
      v: velocity - gravity * t,
    }
  }
  return { sample, duration, peak }
}
