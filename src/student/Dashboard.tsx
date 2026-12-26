import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { catalogue } from '../simulations/catalogue'
import type { Session } from '../framework/contracts'
import { problem, type StudentStore, type Entry, type Change } from './store'
import { Settings } from './account'
type Topic = { lab: string; score: number; reason: string }
type Summary = {
  attempts: number
  passed: number
  mastered: number
  streak: number
  achievements: string[]
  recommendations: Topic[]
  mastery: Topic[]
  recent: { lab: string; kind: string; passed: boolean; createdAt: string }[]
}
const title = (id: string) => catalogue.find((l) => l.id === id)?.title ?? id
const day = (date: string) => new Date(date).toLocaleDateString()
function Overview({ store }: { store: StudentStore }) {
  const [data, set] = useState<Summary>()
  const [error, warn] = useState('')
  useEffect(() => {
    let active = true
    store.call<Summary>('learning/summary').then(
      (v) => {
        if (active) set(v)
      },
      (e) => {
        if (active) warn(problem(e))
      },
    )
    return () => {
      active = false
    }
  }, [store])
  if (!data) return <p role="status">{error || 'Loading your progress…'}</p>
  const completed = [...store.labs.values()].filter((s) => s.complete).length
  return (
    <>
      <div className="student-stats">
        {[
          [completed, 'Guides complete'],
          [data.mastered, 'Labs mastered'],
          [data.passed + ' / ' + data.attempts, 'Checks passed'],
          [data.streak, 'Day streak'],
        ].map(([n, label]) => (
          <div key={label}>
            <b>{n}</b>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <p>
        Mastery requires a correct quiz and a successful challenge in the same lab. Your most recent
        result for each counts. Streaks use UTC days.
      </p>
      {!!data.achievements.length && (
        <div className="student-awards">
          {data.achievements.map((a) => (
            <span key={a}>{a}</span>
          ))}
        </div>
      )}
      <div className="student-grid">
        <section className="student-card">
          <h2>Suggested next</h2>
          {data.recommendations.map((r) => (
            <Link className="student-row" key={r.lab} to={'/lab/' + r.lab + '/explore'}>
              <b>{title(r.lab)}</b>
              <small>{r.reason} →</small>
            </Link>
          ))}
          {!data.recommendations.length && <p>You have mastered all available labs.</p>}
        </section>
        <section className="student-card">
          <h2>Resume an experiment</h2>
          {Array.from(store.labs.entries())
            .reverse()
            .map(([id, s]) => (
              <Link key={id} className="student-row" to={'/lab/' + id + '/experiment'}>
                <b>{title(id)}</b>
                <small>
                  {s.rows.length} observations · {s.complete ? 'Complete' : 'Step ' + (s.step + 1)}
                </small>
              </Link>
            ))}
          {!store.labs.size && <Link to="/">Choose your first lab →</Link>}
        </section>
      </div>
      <div className="student-grid">
        <section className="student-card">
          <h2>Topic mastery</h2>
          {!data.mastery.length && <p>Start a quiz in any lab to see your results.</p>}
          {data.mastery.map((m) => (
            <Link key={m.lab} className="student-row" to={'/lab/' + m.lab + '/explore'}>
              {title(m.lab)}
              <small>
                {m.score} / 2 · {m.reason}
              </small>
            </Link>
          ))}
        </section>
        <section className="student-card">
          <h2>Recent checks</h2>
          {data.recent.map((m, i) => (
            <div className="student-row" key={i}>
              {title(m.lab)}
              <small>
                {day(m.createdAt)} · {m.kind} · {m.passed ? 'Passed' : 'Review'}
              </small>
            </div>
          ))}
        </section>
      </div>
    </>
  )
}
function Notebook({ store }: { store: StudentStore }) {
  const [query, search] = useState('')
  const [error, warn] = useState('')
  const navigate = useNavigate()
  function restore(id: string, s: Session) {
    const old = store.labs.get(id)
    if (
      old &&
      !window.confirm(
        'Replace the current workspace with this copy? Notebook entries will stay intact.',
      )
    )
      return
    store.saveLab(id, s)
    navigate('/lab/' + id + '/explore')
  }
  async function download(id: string, key: string) {
    await store.flush()
    if (store.dirty) {
      warn('Resolve pending changes before downloading.')
      return
    }
    try {
      const response = await fetch('/api/library/reports/' + key, {
        headers: { 'X-Student': store.student.id },
      })
      if (!response.ok) throw Error()
      const url = URL.createObjectURL(await response.blob())
      const link = document.createElement('a')
      link.href = url
      link.download = id + '-report.html'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 10000)
    } catch {
      warn('Connect and sign in to download this report.')
    }
  }
  const notes = store.entries.filter((i) =>
    [i.data.title, i.data.hypothesis, i.data.notes, title(i.lab)]
      .join(' ')
      .toLowerCase()
      .includes(query.toLowerCase()),
  )
  return (
    <>
      <label className="student-form">
        Search experiments
        <input type="search" value={query} onChange={(e) => search(e.target.value)} />
      </label>
      {error && <p role="alert">{error}</p>}
      {!notes.length && (
        <p>
          {query
            ? 'No matching entries.'
            : 'Choose Save to my notebook in the Observations section of any lab.'}
        </p>
      )}
      {notes.map(({ data: n, key, lab, updatedAt }) => (
        <article key={key} className="student-card">
          <small>
            {title(lab)} · {day(updatedAt)}
          </small>
          <h2>{n.title}</h2>
          {n.hypothesis && (
            <p>
              <strong>Hypothesis </strong>
              {n.hypothesis}
            </p>
          )}
          <p>{n.notes}</p>
          <p>{n.session.conclusion}</p>
          <div className="presets">
            <button onClick={() => restore(lab, n.session)}>Reopen experiment</button>
            <button onClick={() => void download(lab, key)}>Download report</button>
            <button
              onClick={() => {
                if (window.confirm('Remove this notebook entry and its report?'))
                  store.saveNote(lab, null, key)
              }}
            >
              Delete entry
            </button>
          </div>
          <details className="student-box">
            <summary>Trial history ({n.session.rows.length})</summary>
            {n.session.rows.map((r, i) => (
              <div key={i} className="student-row">
                <b>
                  Trial {i + 1} · {r.stage}
                </b>
                <p>{r.note}</p>
                <small>
                  {Object.entries(r.cells)
                    .map(([a, b]) => a + ' ' + b)
                    .join(' · ')}
                </small>
                <button
                  onClick={() =>
                    restore(lab, {
                      ...n.session,
                      inputs: r.inputs,
                      time: r.time,
                      batch: r.batch,
                      custom: r.custom,
                      events: r.events,
                    })
                  }
                >
                  Restore trial {i + 1}
                </button>
              </div>
            ))}
          </details>
          <details className="student-box">
            <summary>Edit entry</summary>
            <form
              className="student-form"
              key={updatedAt}
              onSubmit={(e) => {
                e.preventDefault()
                const values = Object.fromEntries(new FormData(e.currentTarget))
                if (!String(values.title).trim()) {
                  warn('Enter a title.')
                  return
                }
                store.saveNote(lab, { ...n, ...values } as Entry, key)
                e.currentTarget.closest('details')?.removeAttribute('open')
              }}
            >
              <label>
                Title
                <input name="title" defaultValue={n.title} maxLength={120} required />
              </label>
              <label>
                Hypothesis
                <textarea name="hypothesis" defaultValue={n.hypothesis} maxLength={3000} />
              </label>
              <label>
                Notes
                <textarea name="notes" defaultValue={n.notes} maxLength={10000} />
              </label>
              <button>Save changes</button>
            </form>
          </details>
        </article>
      ))}
    </>
  )
}
function describe(change?: Change) {
  if (!change?.data) return 'Removed'
  if (change.data === true) return 'Starred'
  if ('session' in change.data)
    return (
      change.data.title +
      ' · ' +
      change.data.session.rows.length +
      ' observations · ' +
      change.data.notes.slice(0, 140)
    )
  return (
    change.data.rows.length +
    ' observations · Step ' +
    (change.data.step + 1) +
    ' · ' +
    Object.entries(change.data.inputs)
      .map(([k, v]) => k + ' = ' + v)
      .join(', ')
  )
}
export function Dashboard({ store, exit }: { store: StudentStore; exit: () => void }) {
  const [tab, setTab] = useState('Overview')
  const [message, show] = useState('')
  const [revision, refresh] = useState(0)
  return (
    <div className="student-page">
      <Link to="/">← Simulation library</Link>
      <div className="student-line">
        <h1>{store.student.name}’s labs</h1>
        <button
          onClick={async () => {
            await store.flush()
            if (store.dirty) {
              show('')
              return
            }
            try {
              await store.load()
              refresh((n) => n + 1)
              show(store.dirty ? '' : 'Up to date.')
            } catch (e) {
              show(problem(e))
            }
          }}
        >
          Sync now
        </button>
      </div>
      <p role="status">
        {store.status} {message === 'Up to date.' && store.dirty ? '' : message}
      </p>
      {[...store.rejected].map(([id, { change, message }]) => (
        <section key={id} className="student-card">
          <h2>
            {title(change.lab)} · Unsaved {change.kind}
          </h2>
          <p>{message} Edit the item to try again, or discard the local change.</p>
          <button
            onClick={async () => {
              if (window.confirm('Discard this unsaved change and load the cloud version?'))
                try {
                  await store.discard(id)
                } catch (e) {
                  show(problem(e))
                }
            }}
          >
            Discard local change
          </button>
        </section>
      ))}
      {[...store.conflicts].map(([id, remote]) => (
        <section key={id} className="student-card">
          <h2>
            {title(remote.lab)} · {remote.kind}
          </h2>
          <p>
            Another device saved changes on {day(remote.updatedAt)}. Choose which version to keep.
            The other version will be replaced.
          </p>
          <div className="presets">
            <p>Cloud · {describe(remote)}</p>
            <p>This device · {describe(store.localVersion(id))}</p>
            <button onClick={() => store.resolve(id, false)}>Use cloud version</button>
            <button onClick={() => store.resolve(id, true)}>Keep this version</button>
          </div>
        </section>
      ))}
      <div role="group" className="presets" aria-label="Student pages">
        {['Overview', 'Notebook', 'Settings'].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Overview' ? (
        <Overview key={revision} store={store} />
      ) : tab === 'Notebook' ? (
        <Notebook store={store} />
      ) : (
        <Settings store={store} exit={exit} />
      )}
    </div>
  )
}
