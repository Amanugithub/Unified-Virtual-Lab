import type { Field, Inputs, Target } from '../framework/contracts'

export const integer = (n: number) => (Number.isInteger(n) ? undefined : 'Enter a whole number.')
export const whole = (
  key: string,
  label: string,
  initial: number,
  min: number,
  max: number,
): Field => ({ key, label, initial, min, max, step: 1, reject: integer })
export const choice = (key: string, label: string, options: string[]): Field => ({
  ...whole(key, label, 0, 0, options.length - 1),
  options,
})
export const fixed = (label: string, values: Inputs) => ({ label, apply: () => values })
export const target = (label: string, values: Inputs, column: string): Target => ({
  label,
  accepts: ({ inputs }) => Object.entries(values).every(([key, v]) => inputs[key] === v),
  summary: ({ cells }) => cells[column],
})
