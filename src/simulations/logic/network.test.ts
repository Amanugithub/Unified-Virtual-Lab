import { expect, it } from 'vitest'
import {
  add,
  blankNetwork,
  connect,
  fromTree,
  remove,
  networkView,
  combinations,
  missing,
  halfAdder,
  majority,
} from './network'
import { examples, signal, parseTree } from './tree'

it('imports each book circuit with shared inputs and preserves all four rows', () => {
  for (const { code } of examples) {
    const net = fromTree(code)
    expect(missing(net)).toBeUndefined()
    for (const { bits, values } of combinations(net))
      expect(values.Y).toBe(signal(parseTree(code), bits[0], bits[1]))
  }
})
it('supports fan-out to both pins and rejects cycles without losing a wire', () => {
  let board = add(add(blankNetwork(), 'NOT', 0, 0), 'NAND', 0, 0)
  board = connect(board, 'A', { id: 'G2', index: 0 })
  board = connect(board, 'A', { id: 'G2', index: 1 })
  board = connect(board, 'G2', { id: 'G1', index: 0 })
  board = connect(board, 'G1', { id: 'Y', index: 0 })
  expect(() => connect(board, 'G1', { id: 'G2', index: 0 })).toThrow(/feedback/)
  expect(() => connect(board, 'G2', { id: 'G2', index: 1 })).toThrow(/feedback/)
  expect(combinations(board).map((r) => r.values.Y)).toEqual([0, 0, 1, 1])
  const open = remove(board, 'G2')
  expect(networkView(open, { a: 1, b: 1 }).recordIssue).toContain('G1')
  expect(combinations(open)[0].values.Y).toBeUndefined()
})
it('enumerates all inputs for a vote and records both half-adder outputs', () => {
  const vote = majority()
  expect(
    combinations(vote)
      .map((r) => r.values.Y)
      .join(''),
  ).toBe('00010111')
  expect(combinations({ ...vote, extra: [0, 1] })).toHaveLength(16)
  for (const { bits, values } of combinations(halfAdder()))
    expect(values.Y! + 2 * values.Z!).toBe(bits[0] + bits[1])
  expect(networkView(halfAdder(), { a: 1, b: 1 }).readings).toEqual({
    'Output Y': '0',
    'Output Z': '1',
  })
})
