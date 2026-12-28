import { paths } from '../app/paths'
import { catalogue } from '../simulations/catalogue'
import type { Sessions } from '../framework/contracts'
import type { Summary } from '../student/progress'
import type { RecordBook } from './coach'

export function recommend(book: RecordBook, sessions: Sessions, summary?: Summary) {
  const labs = Array.from(sessions.keys())
    .reverse()
    .flatMap((id) => catalogue.filter((l) => l.id === id))
  const active = labs.find((l) => book[l.id]?.misses && book[l.id]?.stage !== 'done')
  if (active) return { lab: active, practice: true, reason: 'Review your prediction with Orbit.' }
  const check = summary?.recommendations.find((r) =>
    summary.mastery.some((m) => m.lab === r.lab && m.score < 2),
  )
  const retry = catalogue.find((l) => l.id === check?.lab)
  if (check && retry) return { lab: retry, reason: check.reason + ' in Check my understanding.' }
  const resume = labs.find((l) => book[l.id] && book[l.id]?.stage !== 'done')
  if (resume)
    return { lab: resume, practice: true, reason: 'Continue your practice from the last question.' }
  const guide = labs.find((l) => {
    const state = sessions.get(l.id)!
    return !state.complete && (state.step > 0 || state.rows.some((r) => r.mode === 'experiment'))
  })
  if (guide) return { lab: guide, guided: true, reason: 'Continue the experiment you started.' }
  const mastered = new Set(summary?.mastery.filter((m) => m.score === 2).map((m) => m.lab))
  const anchor =
    labs.find(
      (l) =>
        sessions.get(l.id)?.rows.length ||
        book[l.id]?.stage === 'done' ||
        sessions.get(l.id)?.complete,
    ) ?? catalogue.find((l) => mastered.has(l.id))
  if (!anchor) return
  const path = paths.find((p) => p.labs.includes(anchor))!
  const index = path.labs.indexOf(anchor)
  const fresh = (l: typeof anchor) =>
    !mastered.has(l.id) &&
    !sessions.get(l.id)?.complete &&
    !sessions.get(l.id)?.rows.length &&
    book[l.id]?.stage !== 'done'
  const next = [...path.labs.slice(index + 1), ...path.labs.slice(0, index)].find(fresh)
  if (next) return { lab: next, reason: 'Build on ' + anchor.title + ' in “' + path.title + '”.' }
  const related = catalogue.find(
    (l) => l.pairs.some((pair) => anchor.pairs.includes(pair)) && fresh(l),
  )
  if (related)
    return { lab: related, reason: 'Explore another topic from the same subject and grade.' }
}
