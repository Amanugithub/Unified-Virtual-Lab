import type { ComponentType, ReactNode } from 'react'

export type Inputs = Readonly<Record<string, number>>
export type Field = {
  key: string
  label: string
  initial: number
  min: number
  max: number
  step: number
  sceneStep?: number
  displayNumber?: (value: number) => string
  visibleWhen?: (inputs: Inputs) => boolean
  log?: boolean
  options?: string[]
  reject?: (n: number) => string | undefined
}
export type Intervention = { time: number; kind: string; value: number }
export type Batch = { outcomes: readonly number[]; run: number }
export type EditorProps = {
  saved: string[]
  save: (designs: string[]) => void
  editInputs: (changes: Inputs, returnToModel?: boolean) => void
  value: string
  change: (value: string) => void
  inputs: Inputs
  error?: string
}
export type Row = {
  note?: string
  custom?: string
  events?: readonly Intervention[]
  batch?: Batch
  sim: string
  activity: `ACT-${string}`
  version: string
  mode: 'experiment' | 'explore'
  attempt: number
  stage: string
  inputs: Inputs
  time: number
  cells: Record<string, string>
}
export interface Target {
  label: string
  accepts: (row: Row) => boolean
  summary: (row: Row) => string
}
export interface Definition {
  id: `SIM-${string}`
  activity: `ACT-${string}`
  version: string
  source: string
  notes: string
  fields: Field[]
  presets: { label: string; apply: (p: Inputs) => Inputs }[]
  extendTrials?: boolean
  batch?: (inputs: Inputs) => number[]
  clock?: {
    duration: (p: Inputs, events?: readonly Intervention[]) => number
    step: number
    actions?: { label: string; kind: string; value: number }[]
  }
  view: (
    inputs: Inputs,
    time: number,
    batch?: Batch,
    events?: readonly Intervention[],
  ) => {
    scene: ReactNode
    challenge?: { goal: string; hint: string; why: string; met: boolean }
    recordIssue?: string
    extraCells?: Record<string, string>
    readings: Record<string, string>
  }
  custom?: {
    Editor: ComponentType<EditorProps>
    replaces: string[]
    keepOnPreset?: boolean
    validate?: (value: string) => string | undefined
    view: (inputs: Inputs, value: string, batch?: Batch) => ReturnType<Definition['view']>
    showEquations?: boolean
  }
  analysis?: (rows: Row[]) => ReactNode
  guide: {
    title: string
    predict: string
    steps: string[]
    conclude: string
    targets: Target[]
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
    (def.batch && def.clock) ||
    def.id !== id ||
    def.activity !== activity ||
    !def.fields.length ||
    !def.guide.steps.length ||
    def.guide.targets.some((t) => !t.label.trim()) ||
    def.guide.targets.length < 2 ||
    new Set(def.guide.targets.map((t) => t.label)).size !== def.guide.targets.length ||
    new Set(def.fields.map((f) => f.label)).size !== def.fields.length ||
    !def.version ||
    !def.source ||
    new Set(def.fields.map((f) => f.key)).size !== def.fields.length ||
    def.fields.some(
      (f) =>
        !f.label ||
        !f.key ||
        ![f.min, f.max, f.step].every(Number.isFinite) ||
        f.min >= f.max ||
        (f.log && f.min <= 0) ||
        !(f.step > 0) ||
        validate(f, String(f.initial)),
    ) ||
    (def.clock && (!Number.isFinite(def.clock.step) || !(def.clock.step > 0)))
  )
    throw Error('Invalid definition for ' + id + ' / ' + activity)
  const initial = defaults(def)
  for (const preset of def.presets) {
    const values = preset.apply(initial)
    const bad = def.fields.find((f) => validate(f, String(values[f.key])))
    if (bad) throw Error(id + ' · ' + preset.label + ' · invalid ' + bad.key)
  }
  if (def.clock) {
    const duration = def.clock.duration(initial)
    if (!Number.isFinite(duration) || duration <= 0) throw Error(id + ' · invalid duration')
  }
}
export type Snapshot = { inputs: Inputs; custom?: string; readings: Record<string, string> }
export type Session = {
  conclusion?: string
  trialNote?: string
  reference?: Snapshot
  saved?: string[]
  custom?: string
  events?: readonly Intervention[]
  batch?: Batch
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
// Every captured state can satisfy at most one comparison in this attempt.
export function evidence(def: Definition, rows: Row[], attempt: number) {
  const matches = def.guide.targets.map((target) => ({ target, row: undefined as Row | undefined }))
  const seen = new Set<string>()
  for (const row of rows) {
    if (
      row.custom ||
      row.mode !== 'experiment' ||
      row.attempt !== attempt ||
      row.sim !== def.id ||
      row.version !== def.version ||
      row.activity !== def.activity
    )
      continue
    const key = JSON.stringify([
      row.time,
      row.events,
      ...def.fields.map((field) => row.inputs[field.key]),
    ])
    if (seen.has(key)) continue
    const match = matches.find((m) => !m.row && m.target.accepts(row))
    if (match) {
      seen.add(key)
      match.row = row
    }
  }
  return matches
}
export const fmt = (value: number) => Number(value.toPrecision(6)).toString()
