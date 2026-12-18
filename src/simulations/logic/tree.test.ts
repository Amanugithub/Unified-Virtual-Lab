import { it, expect } from 'vitest'
import { cases, examples, trace, encode, replace, parseTree, formula, signal } from './tree'
it('edits nested gates, wraps NOT, and preserves original branches', () => {
  const base = parseTree('AND OR A B B')
  const changed = replace(replace(base, '', 'XOR'), '1', 'NOT')
  expect(encode(base)).toBe('AND OR A B B')
  expect(formula(changed)).toBe('((A OR B) XOR NOT B)')
  expect([0, 1, 2, 3].map((i) => signal(changed, i >> 1, i % 2))).toEqual([1, 1, 0, 1])
  expect(encode(replace(changed, '0', 'A'))).toBe('XOR A NOT B')
  expect(encode(replace(changed, '10', 'AND'))).toBe('XOR OR A B NOT AND A B')
})
it('enforces arity and limits circuit depth', () => {
  for (const code of ['OR A', 'AND A B A', 'AND C B', 'NOT NOT NOT NOT NOT A'])
    expect(() => parseTree(code)).toThrow()
})

it('matches every intermediate column in figures 5.31, 5.32 and the review circuits', () => {
  const expected = [
    { C: '0111', D: '0101', Q: '0101' },
    { C: '1010', D: '1000', E: '0111' },
    { C: '1110', Y: '0001' },
    { C: '1100', D: '1010', Y: '1110' },
  ]
  examples.forEach(({ code }, i) => {
    const steps = trace(parseTree(code))
    expect(
      Object.fromEntries(
        steps.map(({ node, name }) => [name, cases.map(([a, b]) => signal(node, a, b)).join('')]),
      ),
    ).toEqual(expected[i])
  })
})
it('implements inversion and both universal gate constructions', () => {
  for (const [code, bits] of [
    ['NOT A', '1100'],
    ['NAND A B', '1110'],
    ['NOR A B', '1000'],
    ['NAND NAND A A NAND B B', '0111'],
    ['NOR NOR A A NOR B B', '0001'],
  ]) {
    expect(cases.map(([a, b]) => signal(parseTree(code), a, b)).join('')).toBe(bits)
  }
  expect(encode(replace(parseTree('NOT AND A B'), '', 'remove'))).toBe('AND A B')
})
