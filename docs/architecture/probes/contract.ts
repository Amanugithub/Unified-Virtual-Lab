// Design probe only. Types describe the boundary between a module and its host.
export type Pair = 'M11' | 'M12' | 'P11' | 'P12' | 'C11' | 'C12'
export type Summary = {
  id: `SIM-${string}`
  activity: `ACT-${string}`
  title: string
  links: readonly { pair: Pair; topic: string; source: string }[]
}
type Field = { label: string; unit: string; help: string } & (
  | { kind: 'numeric'; min: number; max: number; scale: 'linear' | 'log'; step?: number }
  | { kind: 'choice'; values: readonly string[] }
  | { kind: 'custom'; editor: string }
)
export type Issue = { field: string; message: string }
export type Reading = number | string | { undefinedBecause: string }
export type Output = Record<string, Reading>
export type Frame<O extends Output> = { readings: O; finished: boolean }
export type Static<P,O extends Output> = {
  kind: 'static'
  evaluate(inputs: Readonly<P>): O
}
export type Timed<P,O extends Output,E = never> = {
  kind: 'timed'
  stepSeconds: number
  duration(inputs: Readonly<P>): number | null
  sample(inputs: Readonly<P>, seconds: number, events: readonly EventAt<E>[]): O
}
type EventAt<E> = { seconds: number; action: E }
export type Batch<P,O extends Output> = {
  kind: 'batch'
  run(inputs: Readonly<P>, seed: number, count: number): { readings: O; outcomes: readonly number[] }
}
type Context<E> =
  | { kind: 'static' }
  | { kind: 'timed'; seconds: number; events: readonly EventAt<E>[] }
  | { kind: 'batch'; seed: number; count: number; outcomes: readonly number[] }
export type Snapshot<P,O extends Output,E = never> = {
  inputs: P
  constants: Record<string, number>
  readings: O
  units: Record<string, string>
  context: Context<E>
}
export type Row<P,O extends Output,E = never> = Readonly<Snapshot<P,O,E> & {
  sim: Summary['id']; activity: Summary['activity']; version: string
  order: number; attempt: number; stage: string; mode: 'explore' | 'experiment'
}>
export type Definition<P,O extends Output,E = never> = {
  summary: Summary
  version: string
  defaults: P
  parameters: { [K in keyof P]: Field }
  outputs: { [K in keyof O]: { label: string; unit: string; precision?: number } }
  assumptions: readonly string[]
  validate(inputs: Readonly<P>): readonly Issue[]
  model: Static<P,O> | Timed<P,O,E> | Batch<P,O>
  guide: {
    objective: string; prediction: string; conclusion: string
    steps: readonly { id: string; instruction: string }[]
    missingEvidence(rows: readonly Row<P,O,E>[]): readonly string[]
  }
}

// Only valid inputs reach the clock. Clamping is shared by step and play.
export function frame<P,O extends Output,E>(
  model: Timed<P,O,E>, inputs: P, requested: number, events: readonly EventAt<E>[]
): Frame<O> & { seconds: number } {
  if (!Number.isFinite(requested) || requested < 0) throw Error('Invalid time')
  const end = model.duration(inputs)
  const seconds = end === null ? requested : Math.min(end, requested)
  return { seconds, finished: end !== null && seconds >= end,
    readings: model.sample(inputs, seconds, events) }
}

export function validateIndex(entries: readonly Summary[], activities: ReadonlySet<string>) {
  const sims = new Set<string>()
  const used = new Set<string>()
  for (const entry of entries) {
    if (sims.has(entry.id)) throw Error('Duplicate ' + entry.id)
    if (used.has(entry.activity) || !activities.has(entry.activity))
      throw Error('Duplicate or missing ' + entry.activity)
    if (!entry.links.length || entry.links.some(link => !link.topic.trim() || !link.source.trim()))
      throw Error('Missing curriculum metadata for ' + entry.id)
    sims.add(entry.id)
    used.add(entry.activity)
  }
}
