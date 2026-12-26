import { expect, it } from 'vitest'
import { catalogue } from '../simulations/catalogue'
import { fresh } from '../framework/contracts'
import { definition, checkState, gradeChallenge, state } from '../../api/models'
const matrix = [
  ['1', '0'],
  ['0', '1'],
]
const gate = { id: 'G1', gate: 'AND', x: 120, y: 90, from: ['A', 'B'] }
const cases: [number, unknown][] = [
  [2, 'x^2'],
  [5, 'x+1'],
  [8, '110000:000011:0'],
  [14, { temperature: 300, volume: 1, dose: 1 }],
  [19, { extra: [], parts: [gate], out: ['G1'] }],
  [22, { a: matrix, b: matrix, op: 'Multiply', factor: '2', moves: [] }],
  [25, { branches: [{ a: 3, b: 5, ohms: 4 }], probes: [3, 5] }],
  [30, { sample: 0, initial: 1.2, delivered: 0, guess: '', checked: false, orange: false }],
  [44, ['x^2', 'x+1']],
  [73, ['x^2', 'x+1']],
]
for (const [n, value] of cases) {
  it(
    'round-trips custom editor data for activity ' + n + ' and rejects malformed values',
    async () => {
      const d = await definition(catalogue[n - 1].id)
      const custom = typeof value === 'string' ? value : JSON.stringify(value)
      const session = state.parse({ ...fresh(d), custom })
      checkState(d, session)
      expect(() => checkState(d, { ...session, custom: '{' })).toThrow()
      if (n === 8)
        expect(gradeChallenge(d, { inputs: session.inputs, time: 0, custom }).passed).toBe(true)
      if (n === 19) {
        const cyclic = JSON.stringify({
          extra: [],
          parts: [{ ...gate, from: ['A', 'G1'] }],
          out: ['G1'],
        })
        expect(() => checkState(d, { ...session, saved: [cyclic] })).toThrow()
      }
    },
  )
}
