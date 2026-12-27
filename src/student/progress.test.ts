import { expect, it } from 'vitest'
import { paths } from '../app/paths'
import { catalogue } from '../simulations/catalogue'
import type { Row, Session, Sessions } from '../framework/contracts'
import { greeting, progress, type Summary } from './progress'
const lab = catalogue[0].id
const row: Row = {
  sim: lab,
  activity: 'ACT-01',
  stage: 'Explore',
  mode: 'explore',
  attempt: 1,
  inputs: { h: 10 },
  time: 0,
  version: '1',
  cells: { h: '10', t: '0' },
}
const session: Session = {
  rows: [row],
  inputs: row.inputs,
  attempt: 1,
  time: 0,
  step: 0,
  complete: false,
}
const sessions = (s: Session): Sessions => new Map([[lab, s]])
const summary: Summary = {
  passed: 2,
  attempts: 2,
  streak: 1,
  mastered: 1,
  achievements: [],
  recent: [],
  mastery: [{ lab, score: 2, reason: '' }],
  recommendations: [],
}
it('ignores visits and duplicate trials, and tracks conclusions separately', () => {
  expect(progress(sessions({ ...session, rows: [] })).collection).toHaveLength(0)
  expect(
    progress(sessions({ ...session, rows: [row, { ...row }], conclusion: ' ' })).earned.map(
      (a) => a.id,
    ),
  ).toEqual(['first'])
  expect(
    progress(
      sessions({ ...session, rows: [row, { ...row, time: 1 }], conclusion: 'Slower' }),
    ).earned.map((a) => a.id),
  ).toEqual(['first', 'compare', 'reflect'])
})
it('deduplicates workspace, notebook snapshots and mastery and restores archived trials', () => {
  const saved = { lab, data: { session, title: 'My trial', pair: [], notes: '', hypothesis: '' } }
  const p = progress(sessions(session), [saved, saved], summary)
  expect(p.collection).toHaveLength(1)
  expect(p.collection[0].archived).toBe(false)
  expect(progress(new Map(), [saved]).collection[0].archived).toBe(true)
  expect(progress(new Map(), [], summary).earned.map((a) => a.id)).toEqual(['answer', 'master'])
  expect(
    progress(new Map(), [], { ...summary, mastered: 0, mastery: [{ lab, score: 1, reason: '' }] })
      .collection,
  ).toHaveLength(0)
})
it('counts each shared subject once and never awards multiple discoveries for the same lab', () => {
  const shared = catalogue.find((l) => l.pairs.join(',') === 'C11,P12')!
  const both = progress(new Map([[shared.id, session]]))
  expect(both.collection).toHaveLength(1)
  expect(both.emblems.map((e) => e.discovered)).toEqual([1, 1, 0])
  const math = catalogue.find((l) => l.pairs.join(',') === 'M11,M12')!
  expect(progress(new Map([[math.id, session]])).emblems[2].discovered).toBe(1)
})
it('requires an intact path and derives every badge from all subjects and the latest checks', () => {
  const all: Sessions = new Map(
    catalogue.map((l) => [
      l.id,
      { ...session, complete: true, rows: [row, { ...row, time: 2 }], conclusion: 'Faster' },
    ]),
  )
  const p = progress(all, [], {
    ...summary,
    streak: 3,
    mastered: catalogue.length,
    mastery: catalogue.map((l) => ({ lab: l.id, score: 2, reason: '' })),
  })
  expect(p.completePaths).toHaveLength(paths.length)
  expect(p.emblems.every((e) => e.mastered === e.total)).toBe(true)
  expect(p.earned).toHaveLength(12)
  for (const path of paths) all.delete(path.labs[0].id)
  expect(progress(all).earned.map((a) => a.id)).not.toContain('path')
})
it('greets by local time without carrying a name into the guest session', () => {
  expect(greeting('Sara', 2, 11)).toBe('Good morning, Sara')
  expect(greeting('Sara', 0, 12)).toBe('Good afternoon, Sara')
  expect(greeting('Sara', 0, 18)).toBe('Good evening, Sara')
  expect(greeting(undefined, 2)).toBe('Welcome back, explorer')
})
