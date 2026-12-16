import type { Inputs } from '../../framework/contracts'

const degrees = (x: number, y: number) => (Math.atan2(y, x) * 180) / Math.PI
export const high = { height: 0, speed: 25, angle: degrees(15, 20), gravity: 10 }
export const low = { ...high, angle: degrees(20, 15) }
export const horizontal = { ...high, height: 5, angle: 0 }

// Use the book's component pairs directly at their exact preset angles.
// Other angles, including rounded entries, use ordinary trigonometry.
export function flight({ height, speed, angle, gravity }: Inputs) {
  if (
    ![height, speed, angle, gravity].every(Number.isFinite) ||
    height < 0 ||
    speed <= 0 ||
    gravity <= 0 ||
    angle < 0 ||
    angle > 90
  )
    throw RangeError('Invalid ball settings')
  const radians = (angle * Math.PI) / 180
  const vx =
    angle === 90
      ? 0
      : angle === high.angle
        ? (speed * 3) / 5
        : angle === low.angle
          ? (speed * 4) / 5
          : speed * Math.cos(radians)
  const vy0 =
    angle === high.angle
      ? (speed * 4) / 5
      : angle === low.angle
        ? (speed * 3) / 5
        : speed * Math.sin(radians)
  const peakTime = vy0 / gravity
  const peak = height + vy0 ** 2 / (2 * gravity)
  const duration = (vy0 + Math.sqrt(vy0 ** 2 + 2 * gravity * height)) / gravity
  const range = vx * duration
  function sample(seconds: number) {
    if (!Number.isFinite(seconds)) throw RangeError('Invalid time')
    const t = Math.min(duration, Math.max(0, seconds))
    const y = t === duration ? 0 : Math.max(0, height + t * (vy0 - (gravity * t) / 2))
    return { t, x: vx * t, y, dy: y - height, vx, vy: vy0 - gravity * t }
  }
  return { vx, vy0, peak, peakTime, duration, range, sample }
}
