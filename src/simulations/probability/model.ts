import { words } from '../random'
import type { Inputs } from '../../framework/contracts'
export const events = [
  { label: 'Die · at least 4', sides: 6, win: (n: number) => n >= 4 },
  { label: 'Die · even', sides: 6, win: (n: number) => n % 2 === 0 },
  { label: 'Two dice · total 2', sides: 36, win: (n: number) => total(n) === 2 },
  { label: 'Two dice · total 7', sides: 36, win: (n: number) => total(n) === 7 },
  { label: 'Coin · heads', sides: 2, win: (n: number) => n === 1 },
  { label: 'Coin · tails', sides: 2, win: (n: number) => n === 2 },
]
function dice(n: number) {
  return [Math.floor((n - 1) / 6) + 1, ((n - 1) % 6) + 1]
}
function total(n: number) {
  const [a, b] = dice(n)
  return a + b
}
export function label(n: number, sides: number) {
  if (sides === 2) return n === 1 ? 'Heads' : 'Tails'
  return sides === 6 ? String(n) : '(' + dice(n).join(',') + ')'
}
// Weyl sequence with the MurmurHash3 32-bit finalizer. Reject the incomplete
// last block so every ordered outcome gets the same number of words.
export function run({ event, count, seed }: Inputs) {
  const { sides } = events[event]
  const next = words(seed)
  const limit = Math.floor(2 ** 32 / sides) * sides
  const results: number[] = []
  while (results.length < count) {
    const n = next()
    if (n < limit) results.push((n % sides) + 1)
  }
  return results
}
export function summarize(event: number, outcomes: readonly number[], selection?: string) {
  const { sides, win: defaultWin } = events[event]
  const win = selection ? (n: number) => selection[n - 1] === '1' : defaultWin
  const counts = Array.from({ length: sides }, (_, i) => ({
    name: label(i + 1, sides),
    count: 0,
    match: win(i + 1),
  }))
  const favorable = counts.filter((c) => c.match).length
  let hits = 0
  const running = outcomes.map((result, i) => {
    const bin = counts[result - 1]
    bin.count++
    if (bin.match) hits++
    return hits / (i + 1)
  })
  return {
    sides,
    counts,
    favorable,
    hits,
    running,
    probability: favorable / sides,
    observed: running.at(-1) ?? null,
  }
}
