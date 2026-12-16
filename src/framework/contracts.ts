import type { ReactNode } from 'react'

export type Inputs = Readonly<Record<string, number>>
export type Field = {
  key: string
  label: string
  initial: number
  min: number
  max: number
  step: number
  log?: boolean
  options?: string[]
  reject?: (n: number) => string | undefined
}
export type Row = {
  sim: string
  activity: string
  version: string
  mode: 'experiment' | 'explore'
  attempt: number
  stage: string
  inputs: Inputs
  time: number
  cells: Record<string, string>
}
export interface Definition {
  id: string
  activity: string
  version: string
  source: string
  notes: string
  fields: Field[]
  presets: { label: string; apply: (p: Inputs) => Inputs }[]
  clock?: { duration: (p: Inputs) => number; step: number }
  view: (
    inputs: Inputs,
    time: number,
  ) => { scene: ReactNode; extraCells?: Record<string, string>; readings: Record<string, string> }
  analysis?: (rows: Row[]) => ReactNode
  guide: {
    title: string
    predict: string
    steps: string[]
    conclude: string
    missing: (rows: Row[]) => string[]
  }
}

export function defaults(def: Definition): Inputs {
  return Object.fromEntries(def.fields.map((f) => [f.key, f.initial]))
}
export function validate(field: Field, raw: string) {
  const n = Number(raw)
  if (!raw.trim() || !Number.isFinite(n) || n < field.min || n > field.max)
    return 'Enter a number from ' + field.min + ' to ' + field.max + '.'
  if (field.options && !field.options[(n - field.min) / field.step])
    return 'Choose an available option.'
  return field.reject?.(n)
}
export function checkDefinition(def: Definition, id: string, activity: string) {
  if (
    def.id !== id ||
    def.activity !== activity ||
    !def.fields.length ||
    !def.guide.steps.length ||
    !def.version ||
    !def.source ||
    new Set(def.fields.map((f) => f.key)).size !== def.fields.length ||
    def.fields.some((f) => !f.label || !f.key || !(f.step > 0) || validate(f, String(f.initial))) ||
    (def.clock && !(def.clock.step > 0))
  )
    throw Error('Invalid definition for ' + id + ' / ' + activity)
}
export type Session = {
  inputs: Inputs
  time: number
  rows: Row[]
  attempt: number
  step: number
  complete: boolean
}
export function fresh(def: Definition): Session {
  return { inputs: defaults(def), time: 0, rows: [], attempt: 1, step: 0, complete: false }
}
export type Sessions = Map<string, Session>
export function evidence(def: Definition, state: Session) {
  return def.guide.missing(
    state.rows.filter((r) => r.mode === 'experiment' && r.attempt === state.attempt),
  )
}
export const fmt = (value: number) => Number(value.toPrecision(6)).toString()
