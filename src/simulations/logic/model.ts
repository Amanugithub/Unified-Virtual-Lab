import type { Inputs } from '../../framework/contracts'
import { applyGate } from './tree'
export const gates: ('OR' | 'AND' | 'XOR' | 'NAND' | 'NOR')[] = ['OR', 'AND', 'XOR', 'NAND', 'NOR']
function gate(index: number, a: number, b: number) {
  const op = gates[index]
  if (!op) throw RangeError('Unsupported gate')
  return applyGate(op, a, b)
}
export function evaluate({ a, b, first, last }: Inputs) {
  if (![a, b].every((v) => v === 0 || v === 1)) throw RangeError('Use binary inputs')
  const mid = gate(first, a, b)
  return { mid, out: gate(last, mid, b) }
}
