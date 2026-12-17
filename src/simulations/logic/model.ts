import type { Inputs } from '../../framework/contracts'
export const gates = ['OR', 'AND', 'XOR']
export const signs = ['\\lor', '\\land', '\\oplus']
function gate(index: number, a: number, b: number) {
  if (!gates[index]) throw RangeError('Unsupported gate')
  return [a | b, a & b, a ^ b][index]
}
export function evaluate({ a, b, first, last }: Inputs) {
  if (![a, b].every((v) => v === 0 || v === 1)) throw RangeError('Use binary inputs')
  const mid = gate(first, a, b)
  return { mid, out: gate(last, mid, b) }
}
