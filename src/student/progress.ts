import { paths } from '../app/paths'
import type { Session, Sessions } from '../framework/contracts'
import { catalogue, type Subject } from '../simulations/catalogue'
import type { Entry } from './store'

type Topic = { lab: string; score: number; reason: string }
export type Summary = {
  attempts: number
  passed: number
  mastered: number
  streak: number
  achievements: string[]
  recommendations: Topic[]
  mastery: Topic[]
  recent: { lab: string; kind: string; passed: boolean; createdAt: string }[]
}
export const disciplines: Subject[] = ['P', 'C', 'M']
const includes = (pairs: string[], subject: Subject) =>
  pairs.some((pair) => pair.startsWith(subject))
export const labRoute = (id: string, guide = false) =>
  '/lab/' + id + (guide ? '/experiment' : '/explore')

export function progress(
  sessions: Sessions,
  entries: { lab: string; data: Entry }[] = [],
  summary?: Summary,
) {
  const scores = new Map(summary?.mastery.map((m) => [m.lab, m.score]))
  const notes = new Map<string, Session[]>()
  for (const { lab, data } of entries) {
    const saved = notes.get(lab) ?? []
    saved.push(data.session)
    notes.set(lab, saved)
  }
  const labs = catalogue.map((lab) => {
    const current = sessions.get(lab.id)
    const saved = notes.get(lab.id) ?? []
    const records = [...(current ? [current] : []), ...saved]
    const source = records.find((s) => s.rows.length)
    const score = scores.get(lab.id)
    return {
      lab,
      score,
      source,
      archived: !!source && source !== current,
      discovered: !!source || score === 2,
      guided: records.some((s) => s.complete),
      compared: records.some(
        (s) =>
          s.rows.length > 1 &&
          s.rows.some((row) => {
            const first = s.rows[0]
            return (
              row.time !== first.time ||
              row.custom !== first.custom ||
              Object.keys(row.inputs).some((k) => row.inputs[k] !== first.inputs[k]) ||
              Object.keys(row.cells).some((k) => row.cells[k] !== first.cells[k]) ||
              Object.keys(first.cells).length !== Object.keys(row.cells).length
            )
          }),
      ),
      reflected: records.some((s) => s.rows.length && s.conclusion?.trim()),
    }
  })
  const order = new Map(Array.from(sessions.keys(), (id, i) => [id, i]))
  const collection = labs
    .filter((l) => l.discovered)
    .sort((a, b) => (order.get(b.lab.id) ?? -1) - (order.get(a.lab.id) ?? -1))
  const guides = new Set(labs.filter((l) => l.guided).map((l) => l.lab.id))
  const completePaths = paths.filter((path) => path.labs.every((l) => guides.has(l.id)))
  const emblems = disciplines.map((subject) => {
    const group = labs.filter((l) => includes(l.lab.pairs, subject))
    const mastered = group.filter((l) => l.score === 2).length
    const discovered = group.filter((l) => l.discovered).length
    const next =
      group.find((l) => l.score === 1) ??
      group.find((l) => l.discovered && l.score !== 2) ??
      group.find((l) => l.score !== 2)
    return { subject, mastered, discovered, total: group.length, next }
  })
  const badges = [
    [
      'first',
      'First discovery',
      'Record an observation in a lab.',
      collection.filter((l) => l.source).length,
      1,
    ],
    [
      'compare',
      'Spot the difference',
      'Record two different trials in one lab.',
      labs.filter((l) => l.compared).length,
      1,
    ],
    ['guide', 'Follow the evidence', 'Finish a guided experiment.', guides.size, 1],
    [
      'reflect',
      'In your own words',
      'Write a conclusion for a recorded experiment.',
      labs.filter((l) => l.reflected).length,
      1,
    ],
    [
      'three',
      'Across disciplines',
      'Record a trial in each of the three subjects.',
      disciplines.filter((s) => collection.some((l) => l.source && includes(l.lab.pairs, s)))
        .length,
      3,
    ],
    ['five', 'Field explorer', 'Collect discoveries in five labs.', collection.length, 5],
    [
      'path',
      'Trailblazer',
      'Finish every guide in one learning path.',
      Math.max(0, ...paths.map((path) => path.labs.filter((l) => guides.has(l.id)).length)),
      paths[0].labs.length,
    ],
    ['ten', 'Researcher', 'Finish ten guided experiments.', guides.size, 10],
    ['answer', 'First correct answer', 'Pass a quiz or challenge check.', summary?.passed, 1],
    ['master', 'First lab mastered', 'Pass both checks in one lab.', summary?.mastered, 1],
    [
      'practice',
      'Three days of practice',
      'Attempt a check on three consecutive UTC days.',
      summary?.streak,
      3,
    ],
    ['expert', 'Five labs mastered', 'Pass both checks in five labs.', summary?.mastered, 5],
  ] as const
  const awards = badges.map(([id, title, description, value, target]) => ({
    id,
    title,
    description,
    value,
    target,
    earned: value !== undefined && value >= target,
  }))
  return {
    labs,
    collection,
    guides,
    completePaths,
    emblems,
    awards,
    earned: awards.filter((a) => a.earned),
  }
}
export type Progress = ReturnType<typeof progress>
export type Award = Progress['awards'][number]
export function greeting(name: string | undefined, count: number, hour = new Date().getHours()) {
  const time = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'
  return name
    ? 'Good ' + time + ', ' + name
    : count
      ? 'Welcome back, explorer'
      : 'Ready to explore?'
}
