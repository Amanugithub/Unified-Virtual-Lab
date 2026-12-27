import { useSummary } from './useSummary'
import { ProgressBanner } from './Discoveries'
import { progress } from './progress'
import { Medal } from './Medal'
import {
  ArrowLeft,
  BookOpenCheck,
  Target,
  Flame,
  CheckCheck,
  Atom,
  FlaskConical,
  Shapes,
  ArrowUpRight,
  History,
  Compass,
  LayoutGrid,
  NotebookPen,
  Settings2,
  RefreshCw,
  Search,
  Download,
  Trash2,
  Play,
  Clock3,
  CloudCheck,
  CloudOff,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { catalogue } from '../simulations/catalogue'
import type { Session } from '../framework/contracts'
import { problem, type StudentStore, type Entry, type Change } from './store'
import { Orbit } from './Orbit'
import { Settings } from './account'
const title = (id: string) => catalogue.find((l) => l.id === id)?.title ?? id
const day = (date: string) => new Date(date).toLocaleDateString()
function SubjectIcon({ id }: { id: string }) {
  const subject = catalogue.find((l) => l.id === id)?.pairs[0][0]
  const Icon = subject === 'P' ? Atom : subject === 'C' ? FlaskConical : Shapes
  return (
    <span aria-hidden="true" className={'subject-stamp stamp-' + subject}>
      <Icon />
    </span>
  )
}
function Overview({ store }: { store: StudentStore }) {
  const { data, error, retry } = useSummary()
  const report = progress(store.labs, store.entries, data)
  if (error)
    return (
      <>
        <ProgressBanner report={report} name={store.student.name} compact />
        <p role="alert">
          {error}
          <button onClick={retry}>Retry checks</button>
        </p>
      </>
    )
  if (!data) return <p role="status">Gathering your trials and checks…</p>
  const completed = [...store.labs.values()].filter((s) => s.complete).length
  return (
    <>
      <ProgressBanner
        report={report}
        name={store.student.name}
        grade={store.student.grade}
        compact
      />
      <div className="student-stats">
        {[
          [completed, 'Guides complete'],
          [data.mastered, 'Labs mastered'],
          [data.passed + ' / ' + data.attempts, 'Checks passed'],
          [data.streak, 'Day streak'],
        ].map(([n, label], i) => {
          const Icon = [BookOpenCheck, Target, CheckCheck, Flame][i]
          return (
            <div key={label}>
              <Icon />
              <b>{n}</b>
              <small>{label}</small>
            </div>
          )
        })}
      </div>
      <details className="score-key">
        <summary>How progress works</summary>
        <p>
          Mastery requires a correct quiz and a successful challenge in the same lab. Your most
          recent result for each counts. Streaks use UTC days.
        </p>
      </details>
      <Link className="badge-preview" to="/discoveries?view=badges">
        <div>
          {(report.earned.length ? report.earned : report.awards).slice(-4).map((a) => (
            <Medal key={a.id} id={a.id} earned={a.earned} />
          ))}
        </div>
        <span>
          <b>
            {report.earned.length} of {report.awards.length} badges
          </b>
          <small>{report.earned.at(-1)?.title ?? 'Record a trial to earn your first badge'}</small>
        </span>
        <ArrowUpRight size={18} />
      </Link>
      <div className="student-grid">
        <section className="student-card">
          <h2>
            <Compass />
            Suggested next
          </h2>
          {data.recommendations.map((r) => (
            <Link className="student-row" key={r.lab} to={'/lab/' + r.lab + '/explore'}>
              <SubjectIcon id={r.lab} />
              <b>{title(r.lab)}</b>
              <small>{r.reason}</small>
              <ArrowUpRight />
            </Link>
          ))}
          {!data.recommendations.length && (
            <p>You’ve mastered every lab. What prediction would you test differently now?</p>
          )}
        </section>
        <section className="student-card">
          <h2>
            <History />
            Resume an experiment
          </h2>
          {Array.from(store.labs.entries())
            .reverse()
            .map(([id, s]) => (
              <Link key={id} className="student-row" to={'/lab/' + id + '/experiment'}>
                <SubjectIcon id={id} />
                <b>{title(id)}</b>
                <small>
                  {s.rows.length} observations · {s.complete ? 'Complete' : 'Step ' + (s.step + 1)}
                </small>
                <ArrowUpRight />
              </Link>
            ))}
          {!store.labs.size && (
            <div className="student-empty">
              <FlaskConical />
              <b>Where will you start?</b>
              <p>Choose a lab and try a change. You can pick up here next time.</p>
              <Link className="primary" to="/">
                Explore the library <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
        </section>
      </div>
      <div className="student-grid">
        <section className="student-card">
          <h2>
            <Target />
            Topic mastery
          </h2>
          {!data.mastery.length && (
            <p>
              Open Check my understanding in a lab. Pass its quiz and challenge to earn mastery.
            </p>
          )}
          {data.mastery.map((m) => (
            <Link key={m.lab} className="student-row" to={'/lab/' + m.lab + '/explore'}>
              <SubjectIcon id={m.lab} />
              <b>{title(m.lab)}</b>
              <small>
                {m.score} / 2 · {m.reason}
              </small>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
        <section className="student-card">
          <h2>
            <Clock3 />
            Recent checks
          </h2>
          {!data.recent.length && (
            <p>After your first check, come back here to see what to try again.</p>
          )}
          {data.recent.map((m, i) => (
            <div className="student-row" key={i}>
              <SubjectIcon id={m.lab} />
              <b>{title(m.lab)}</b>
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
      warn('Sync your changes first so the report includes your latest work.')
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
      warn(
        'We couldn’t download your report. Check your connection and make sure you’re signed in.',
      )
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
      <div className="student-line notebook-bar">
        <h2>
          <NotebookPen />
          My notebook <small>{notes.length}</small>
        </h2>
        <label className="student-form">
          <Search />
          <input
            type="search"
            aria-label="Search experiments"
            placeholder="Search experiments"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      {error && <p role="alert">{error}</p>}
      {!notes.length && (
        <div className="student-card student-empty">
          <Orbit mood="curious" />
          <b>{query ? 'Try a different clue' : 'Keep a trial worth revisiting'}</b>
          <p>
            {query
              ? 'Search by lab, experiment title, hypothesis or a word in your notes.'
              : 'Record a trial, then choose Save to my notebook under Observations. Add a note about what surprised you.'}
          </p>
        </div>
      )}
      {notes.map(({ data: n, key, lab, updatedAt }) => (
        <article key={key} className="student-card notebook-entry">
          <SubjectIcon id={lab} />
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
          {n.notes && (
            <p>
              <strong>Notes </strong>
              {n.notes}
            </p>
          )}
          {n.session.conclusion && (
            <p>
              <strong>Conclusion </strong>
              {n.session.conclusion}
            </p>
          )}
          <div className="presets">
            <button onClick={() => restore(lab, n.session)}>
              <Play />
              Reopen experiment
            </button>
            <button onClick={() => void download(lab, key)}>
              <Download />
              Download report
            </button>
            <button
              onClick={() => {
                if (window.confirm('Remove this notebook entry and its report?'))
                  store.saveNote(lab, null, key)
              }}
            >
              <Trash2 />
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
      <Link to="/">
        <ArrowLeft size={16} />
        Simulation library
      </Link>
      <div className="student-line">
        <h1>{store.student.name}’s labs</h1>
        <div className="sync-tools">
          <span role="status">
            {store.dirty ? <CloudOff /> : <CloudCheck />}
            {store.status}
          </span>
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
            <RefreshCw />
            Sync now
          </button>
        </div>
      </div>
      {message && !(store.dirty && message === 'Up to date.') && <p role="status">{message}</p>}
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
      <div role="group" className="student-tabs" aria-label="Student pages">
        {['Overview', 'Notebook', 'Settings'].map((t, i) => {
          const Icon = [LayoutGrid, NotebookPen, Settings2][i]
          return (
            <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
              <Icon />
              {t}
            </button>
          )
        })}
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
