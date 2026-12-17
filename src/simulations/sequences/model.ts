import type { Inputs } from '../../framework/contracts'
export function sequence({ kind, first, step, n }: Inputs) {
  if (
    ![0, 1].includes(kind) ||
    ![first, step].every(Number.isFinite) ||
    !Number.isInteger(n) ||
    n < 1 ||
    n > 20
  )
    throw RangeError('Invalid sequence')
  let sum = 0
  const terms = Array.from({ length: n }, (_, i) => {
    const value = kind ? first * step ** i : first + i * step
    sum += value
    return { index: i + 1, value, sum }
  })
  const limit = kind ? (first === 0 ? 0 : Math.abs(step) < 1 ? first / (1 - step) : null) : null
  return { terms, term: terms[n - 1].value, sum, limit }
}
