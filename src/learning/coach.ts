import { defaults, type Definition, type Inputs } from '../framework/contracts'
import { lessons } from './lessons'

export function practice(def: Definition) {
  const [key, metric, variations, principle] = lessons[def.activity]
  const field = def.fields.find((f) => f.key === key)!
  const initial = defaults(def)
  const format = (value: number) =>
    field.options?.[(value - field.min) / field.step] ?? String(value)
  const cases = [initial[key], ...variations].map((value) => {
    // Complete the Lewis structure when changing the molecule.
    const inputs: Inputs =
      def.activity === 'ACT-51'
        ? { ...initial, kind: value, bonds: 4 - value, pairs: value }
        : { ...initial, [key]: value }
    const { readings } = def.view(inputs, 0)
    return { inputs, setting: format(value), result: readings[metric] }
  })
  return { field, metric, principle, cases }
}

export type Progress = {
  stage: 'predict' | 'reverse' | 'apply' | 'done'
  choice?: number
  support?: boolean
  misses: number
  round: number
}
export const start: Progress = { stage: 'predict', misses: 0, round: 0 }
export type RecordBook = Partial<Record<string, Progress>>

export function question(state: Progress, count: number) {
  const reverse = state.stage === 'reverse'
  // A missed prediction gets a two-choice inverse exercise on the same example.
  const offset = reverse && !state.support ? 1 : 0
  const target = 1 + ((state.round + offset) % (count - 1))
  return {
    target,
    reverse,
    correct: state.choice === target,
    missed: state.choice !== undefined && state.choice !== target,
  }
}

export function compareSetup(def: Definition, current: Inputs, target: Inputs) {
  return def.fields
    .filter((f) => f.visibleWhen?.(target) !== false && current[f.key] !== target[f.key])
    .map((f) => {
      const render = (value: number) => f.options?.[(value - f.min) / f.step] ?? String(value)
      return f.label + ' · ' + render(current[f.key]) + ' → ' + render(target[f.key])
    })
}

// Diagnose the submitted comparison only. A single response cannot establish what a learner believes.
export function explainChoice(
  cases: ReturnType<typeof practice>['cases'],
  target: number,
  choice: number,
  reverse: boolean,
) {
  const selected = cases[choice],
    goal = cases[target]
  if (choice === target) return goal.setting + ' → ' + goal.result + '. '
  if (choice === 0) return 'That is the starting value. Check what changes. '
  const reference = Number(cases[0].result)
  const expected = Number(goal.result) - reference
  const difference = Number(selected.result) - reference
  const direction =
    expected * difference < 0
      ? 'That moves the reading in the opposite direction. '
      : Number.isFinite(difference) && Number.isFinite(expected) && difference !== expected
        ? 'The direction matches. Check the size of the change. '
        : ''
  return (
    direction +
    (reverse
      ? 'That setting gives ' + selected.result + '. '
      : 'You picked the reading for ' + selected.setting + '. ')
  )
}
