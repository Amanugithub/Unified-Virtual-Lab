import type { Inputs } from '../../framework/contracts'
import { words } from '../random'
export function decay({ initial, half }: Inputs, t: number) {
  if (!(
    Number.isFinite(half) &&
    half > 0 &&
    Number.isInteger(initial) &&
    initial >= 0 &&
    Number.isFinite(t) &&
    t >= 0
  ))
    throw RangeError('Invalid population or time')
  const expected = initial * 2 ** (-t / half)
  return { expected, activity: (Math.LN2 * expected) / half }
}
export function run(p: Inputs) {
  if (
    !Number.isInteger(p.seconds) ||
    p.seconds < 0 ||
    p.seconds > 120 ||
    p.initial > 2000 ||
    !Number.isInteger(p.seed)
  )
    throw RangeError('Invalid run')
  const next = words(p.seed)
  let remaining = decay(p, 0).expected
  const survival = 2 ** (-1 / p.half)
  const samples = [remaining]
  for (let t = 1; t <= p.seconds; t++) {
    let count = 0
    for (let i = 0; i < remaining; i++) if (next() / 2 ** 32 < survival) count++
    remaining = count
    samples.push(count)
  }
  return samples
}
