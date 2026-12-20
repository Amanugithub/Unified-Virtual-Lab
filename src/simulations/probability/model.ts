import { words } from '../random'
import type { Inputs } from '../../framework/contracts'
export const events = [
  { label: 'Die · at least 4', sides: 6, win: (n: number) => n >= 4 },
  { label: 'Die · even', sides: 6, win: (n: number) => n % 2 === 0 },
  { label: 'Two dice · total 2', sides: 36, win: (n: number) => total(n) === 2 },
  { label: 'Two dice · total 7', sides: 36, win: (n: number) => total(n) === 7 },
  { label: 'Coin · heads', sides: 2, win: (n: number) => n === 1 },
  { label: 'Coin · tails', sides: 2, win: (n: number) => n === 2 },
  { label: 'Two coins · exactly one head', sides: 4, win: (n: number) => n === 2 || n === 3 },
  {
    label: 'Three coins · at least two heads',
    sides: 8,
    win: (n: number) => [1, 2, 3, 5].includes(n),
  },
  { label: 'Deck · face card', sides: 52, win: (n: number) => (n - 1) % 13 >= 10 },
  {
    label: 'Bag · two blue, no replacement',
    sides: 20,
    win: (n: number) => bag(n).every((i) => i <= 3),
  },
  {
    label: 'Bag · two blue, with replacement',
    sides: 25,
    win: (n: number) => bag(n, true).every((i) => i <= 3),
  },
]
function bag(n: number, replace = false) {
  const width = replace ? 5 : 4
  const a = Math.floor((n - 1) / width) + 1,
    b = ((n - 1) % width) + 1
  return [a, b + Number(!replace && b >= a)]
}
function dice(n: number) {
  return [Math.floor((n - 1) / 6) + 1, ((n - 1) % 6) + 1]
}
function total(n: number) {
  const [a, b] = dice(n)
  return a + b
}
export function label(n: number, sides: number) {
  if (sides === 2) return n === 1 ? 'Heads' : 'Tails'
  if (sides === 4 || sides === 8)
    return (n - 1)
      .toString(2)
      .padStart(Math.log2(sides), '0')
      .replaceAll('0', 'H')
      .replaceAll('1', 'T')
  if (sides === 52)
    return (
      ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'][(n - 1) % 13] +
      ['♠', '♥', '♦', '♣'][Math.floor((n - 1) / 13)]
    )
  if (sides === 20 || sides === 25)
    return bag(n, sides === 25)
      .map((i) => (i <= 3 ? 'B' + i : 'R' + (i - 3)))
      .join(' ')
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

export const rules = ['A', 'B', 'A or B', 'A and B', 'A without B', 'Exactly one', 'Neither']
export function combine(a: string, b: string, rule: number) {
  return Array.from(a, (c, i) => {
    const x = c === '1',
      y = b[i] === '1'
    return [x, y, x || y, x && y, x && !y, x !== y, !x && !y][rule] ? '1' : '0'
  }).join('')
}
export const size = (mask: string) => mask.split('1').length - 1
export function sets(value: string) {
  const [a, b = '0'.repeat(a.length), r = '0'] = value.split(':')
  const rule = Number(r)
  const both = combine(a, b, 3)
  return { a, b, rule, both, result: combine(a, b, rule) }
}
