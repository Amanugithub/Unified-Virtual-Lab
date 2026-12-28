import { recommend } from './recommend'
import type { Summary } from '../student/progress'

import { it, expect } from 'vitest'
import { validate, fresh } from '../framework/contracts'
import { catalogue } from '../simulations/catalogue'
import { registry } from '../simulations/registry'
import { explainChoice, practice, question, start } from './coach'
it.each(catalogue)('$activity offers valid and distinguishable practice cases', async ({ id }) => {
  const { default: def } = await registry[id]!()
  const { cases, field } = practice(def)
  for (const { inputs, result } of cases) {
    expect(field.visibleWhen?.(inputs)).not.toBe(false)
    expect(def.view(inputs, 0).recordIssue).toBeUndefined()
    for (const f of def.fields) expect(validate(f, String(inputs[f.key])), f.label).toBeUndefined()
    expect(result).toBeTruthy()
    expect(result).not.toMatch(/NaN|Infinity|undefined|^—$/)
  }
  expect(new Set(cases.map((c) => c.result)).size, JSON.stringify(cases.map((c) => c.result))).toBe(
    cases.length,
  )
})

it('reviews a missed example before transferring to another setting', () => {
  const reverse = { ...start, stage: 'reverse' as const }
  expect(question(start, 3).target).toBe(1)
  expect(question(reverse, 3).target).toBe(2)
  expect(question({ ...reverse, support: true }, 3).target).toBe(1)
  expect(question({ ...start, round: 1 }, 3).target).toBe(2)
  expect(question(reverse, 2).target).toBe(1)
})
it('prioritizes unfinished practice, missed checks and unfinished guides over new topics', async () => {
  const id = catalogue[0].id,
    other = catalogue[1].id
  const { default: def } = await registry[id]!()
  const sessions = new Map([[id, fresh(def)]])
  const topic = { lab: other, score: 1, reason: 'Retry a missed question' }
  const summary: Summary = {
    attempts: 2,
    passed: 1,
    mastered: 0,
    streak: 0,
    achievements: [],
    recommendations: [topic],
    mastery: [topic],
    recent: [],
  }
  expect(recommend({}, sessions)).toBeUndefined()
  expect(recommend({ [id]: { ...start, misses: 1, choice: 0 } }, sessions, summary)?.lab.id).toBe(
    id,
  )
  expect(recommend({}, sessions, summary)?.lab.id).toBe(other)
  sessions.get(id)!.step = 1
  expect(recommend({}, sessions)?.guided).toBe(true)
  sessions.get(id)!.complete = true
  expect(recommend({}, sessions)?.lab.title).toBe('Ball Trajectory')
})

it('distinguishes reversed direction from an incorrect magnitude and respects categorical readings', async () => {
  const cases = (id: string) => registry[id]!().then((r) => practice(r.default).cases)
  expect(explainChoice(await cases('SIM-CH12-02'), 1, 2, false)).toContain('opposite direction')
  expect(explainChoice(await cases('SIM-PH12-14'), 1, 2, false)).toContain('size of the change')
  expect(explainChoice(await cases('SIM-M-12'), 1, 0, false)).toContain('starting value')
  expect(explainChoice(await cases(catalogue[35].id), 1, 2, false)).not.toContain('direction')
})
