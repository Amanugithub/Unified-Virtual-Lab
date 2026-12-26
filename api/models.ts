import { checkCustom } from './custom'
import { BadRequestException, NotFoundException } from '@nestjs/common'
import { z } from 'zod'
import { catalogue } from '../src/simulations/catalogue'
import { registry } from '../src/simulations/registry'
import {
  evidence,
  validate,
  type Definition,
  type Session,
  type Inputs,
} from '../src/framework/contracts'

export function requireLab(id: string) {
  const entry = catalogue.find((l) => l.id === id)
  if (!entry) throw new NotFoundException('Unknown lab.')
  return entry
}
export async function definition(id: string) {
  requireLab(id)
  return (await registry[id]!()).default
}
const text = z.string().max(32000)
const inputs = z.record(z.string().max(80), z.number())
const cells = z.record(z.string().max(250), text)
const snapshot = z.strictObject({ inputs, custom: text.optional(), readings: cells })
export const trial = z.strictObject({
  inputs,
  custom: text.optional(),
  time: z.number().min(0),
  batch: z
    .strictObject({ run: z.int().positive(), outcomes: z.array(z.int()).max(2001) })
    .optional(),
  events: z
    .array(z.strictObject({ time: z.number().nonnegative(), kind: z.string(), value: z.number() }))
    .max(150)
    .optional(),
})
const row = trial.extend({
  note: z.string().max(220).optional(),
  sim: z.string(),
  version: z.string(),
  activity: z.custom<`ACT-${string}`>((s) => typeof s === 'string' && /^ACT-\d+$/.test(s)),
  mode: z.enum(['experiment', 'explore']),
  attempt: z.int().positive(),
  stage: text,
  cells,
})
export const state = trial.extend({
  rows: z.array(row).max(200),
  conclusion: z.string().max(3000).optional(),
  trialNote: z.string().max(220).optional(),
  step: z.int().nonnegative(),
  attempt: z.int().positive(),
  complete: z.boolean(),
  saved: z.array(text).max(100).optional(),
  reference: snapshot.optional(),
})
export const note = z.strictObject({
  title: z.string().trim().min(1).max(120),
  hypothesis: z.string().max(3000),
  notes: z.string().max(10000),
  session: state,
  pair: z.array(z.int().nonnegative()).max(2),
})
export function invalid(message = 'Invalid simulation state.'): never {
  throw new BadRequestException(message)
}
function checkInputs(d: Definition, p: Inputs) {
  if (
    Object.keys(p).length !== d.fields.length ||
    d.fields.some((f) => !Object.hasOwn(p, f.key) || validate(f, String(p[f.key])))
  )
    invalid('Check the parameter ranges for ' + d.id + '.')
}
function checkTrial(
  d: Definition,
  t: Pick<Session, 'inputs' | 'custom' | 'time' | 'batch' | 'events'>,
) {
  checkInputs(d, t.inputs)
  checkCustom(d, t.inputs, t.custom)
  const history = t.events ?? []
  if (
    history.some(
      (e, i) =>
        e.time < (history[i - 1]?.time ?? 0) ||
        !d.clock?.actions?.some((a) => a.kind === e.kind && a.value === e.value),
    )
  )
    invalid()
  const limit = d.clock?.duration(t.inputs, history) ?? 0
  if (
    !Number.isFinite(limit) ||
    t.time > limit + 1e-7 ||
    history.some((e) => e.time > limit + 1e-7)
  )
    invalid()
  if (
    t.batch &&
    (!d.batch || JSON.stringify(d.batch(t.inputs)) !== JSON.stringify(t.batch.outcomes))
  )
    invalid('Invalid trial outcomes.')
}
export function checkState(d: Definition, s: Session) {
  if (s.step >= d.guide.steps.length) invalid()
  checkTrial(d, s)
  if (s.reference) {
    checkInputs(d, s.reference.inputs)
    checkCustom(d, s.reference.inputs, s.reference.custom)
  }
  if (s.saved?.length && d.activity !== 'ACT-19') invalid()
  for (const code of s.saved ?? []) checkCustom(d, s.inputs, code)
  for (const r of s.rows) {
    if (
      r.sim !== d.id ||
      r.activity !== d.activity ||
      r.version !== d.version ||
      r.attempt > s.attempt
    )
      invalid()
    checkTrial(d, r)
  }
  if (s.complete && evidence(d, s.rows, s.attempt).some((match) => !match.row))
    invalid('Complete the guided observations first.')
}
export function gradeChallenge(d: Definition, input: unknown) {
  const t = trial.parse(input)
  if (t.custom && d.activity !== 'ACT-08')
    invalid('Return to the built-in model before checking this challenge.')
  checkTrial(d, t)
  const result = t.custom
    ? d.custom!.view(t.inputs, t.custom, t.batch)
    : d.view(
        t.inputs,
        t.time,
        t.batch,
        t.events?.filter((e) => e.time <= t.time),
      )
  const ch = result.challenge
  if (!ch) invalid('This setup has no challenge.')
  return { passed: ch.met, feedback: ch.met ? ch.why : ch.hint }
}
