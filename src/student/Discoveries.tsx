import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  LockKeyhole,
  Search,
  BookOpen,
  Sparkles,
} from 'lucide-react'
import { catalogue, subjects, type Subject } from '../simulations/catalogue'
import type { Sessions } from '../framework/contracts'
import { LabDrawing } from '../components/LabPreview'
import { Medal } from './Medal'
import { Orbit } from './Orbit'
import { useSummary } from './useSummary'
import { useStudent } from './store'
import { greeting, labRoute, progress, type Progress } from './progress'
import './discoveries.css'

function nextStep(p: Progress, grade?: number | null) {
  const partial = p.labs.find((l) => l.score === 1)
  if (partial)
    return {
      text: 'One more check to master ' + partial.lab.title + '.',
      to: labRoute(partial.lab.id),
      label: 'Finish the checks',
    }
  const guide = p.collection.find((l) => !l.guided && l.score !== 2)
  if (guide)
    return {
      text: 'Finish the guided experiment in ' + guide.lab.title + '.',
      to: labRoute(guide.lab.id, true),
      label: 'Open guide',
    }
  const unseen = p.labs.filter((l) => !l.discovered)
  const next =
    unseen.find((l) => l.lab.pairs.some((pair) => pair.endsWith(String(grade)))) ?? unseen[0]
  if (next)
    return {
      text: 'Record a trial in ' + next.lab.title + ' to add it to your collection.',
      to: labRoute(next.lab.id),
      label: 'Explore lab',
    }
  return {
    text: 'You’ve collected every lab. Revisit an experiment and test a new prediction.',
    to: '/',
    label: 'Browse labs',
  }
}
const greetings = [
  ['winking', 'Orbit winks back.'],
  ['starstruck', 'Orbit has stars in his eyes.'],
  ['puzzled', 'Orbit looks puzzled.'],
  ['inspired', 'Orbit has an idea!'],
  ['affectionate', 'Orbit sends you a little love.'],
] as const

function GreetOrbit({ count }: { count: number }) {
  const [taps, setTaps] = useState(0)
  const [responding, setResponding] = useState(false)
  useEffect(() => {
    if (!taps) return
    const timer = window.setTimeout(() => setResponding(false), 2000)
    return () => window.clearTimeout(timer)
  }, [taps])
  const [mood, description] = greetings[(taps + greetings.length - 1) % greetings.length]
  return (
    <div className="progress-planet">
      <button
        type="button"
        aria-label="Say hi to Orbit"
        title="Say hi to Orbit"
        onClick={() => {
          setTaps((n) => n + 1)
          setResponding(true)
        }}
      >
        <Orbit mood={responding ? mood : count ? 'proud' : 'curious'} />
      </button>
      <span role="status">{responding && description}</span>
    </div>
  )
}

export function ProgressBanner({
  report,
  name,
  grade,
  compact = false,
}: {
  report: Progress
  name?: string
  grade?: number | null
  compact?: boolean
}) {
  const next = nextStep(report, grade)
  const count = report.collection.length
  return (
    <div className={'progress-banner' + (compact ? ' short' : '')}>
      <div>
        <span className="progress-kicker">
          <Sparkles size={15} /> {count} of {catalogue.length} discoveries
        </span>
        <h2>{greeting(name, count)}</h2>
        <p>{next.text}</p>
        <Link to={compact ? '/discoveries' : next.to}>
          {compact ? 'My discoveries' : next.label}
          <ArrowRight size={16} />
        </Link>
      </div>
      <GreetOrbit count={count} />
    </div>
  )
}

function SubjectEmblems({
  report,
  verified,
  filter,
  choose,
}: {
  report: Progress
  verified: boolean
  filter: string
  choose: (key: Subject) => void
}) {
  return (
    <div className="emblem-grid">
      {report.emblems.map(({ subject, mastered, discovered, total }) => {
        const count = verified ? mastered : discovered
        const thresholds = [1, 5, 10, total]
        const rank = thresholds.filter((t) => count >= t).length
        const stage = ['Beginner', 'Explorer', 'Specialist', 'Expert', 'Complete'][rank]
        const next = thresholds[rank]
        return (
          <button
            key={subject}
            aria-pressed={filter === subject}
            className={'subject-emblem tone-' + subject}
            onClick={() => choose(subject)}
          >
            <Medal id={subject} earned={count > 0} rank={verified ? rank : 0} />
            <span>
              <b>{subjects[subject]}</b>
              <small>
                {verified ? stage + ' · ' : ''}
                {count} / {total} {verified ? 'mastered' : 'collected'}
              </small>
              <progress
                max={total}
                value={count}
                aria-label={subjects[subject] + (verified ? ' mastery' : ' discoveries')}
              />
              <small>
                {next
                  ? verified
                    ? 'Next rank at ' + next + ' mastered'
                    : next - count + ' more to reach ' + next
                  : 'All labs covered'}
              </small>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function BadgeShelf({ report, guest }: { report: Progress; guest: boolean }) {
  return (
    <>
      <p className="progress-info">
        Badges follow your current work, including saved notebook trials. Clearing evidence,
        restarting a guide or changing a check result can change a badge. Streaks use UTC days.
      </p>
      <div className="award-grid">
        {report.awards.map((a) => (
          <article key={a.id} className="award-card" data-earned={a.earned}>
            <Medal id={a.id} earned={a.earned} />
            <div>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              {a.earned ? (
                <b>
                  <Check size={15} /> Earned
                </b>
              ) : a.value === undefined ? (
                <small>
                  <LockKeyhole size={14} />
                  {guest ? 'Sign in for checks' : 'Checks unavailable'}
                </small>
              ) : (
                <>
                  <progress aria-label={a.title} value={a.value} max={a.target} />
                  <small>
                    {a.value} of {a.target}
                  </small>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      {!!report.completePaths.length && (
        <div className="finished-paths">
          <h3>Completed paths</h3>
          {report.completePaths.map((path) => (
            <p key={path.title}>
              <Check size={16} />
              {path.title}
            </p>
          ))}
        </div>
      )}
    </>
  )
}

function DiscoveryCard({ item }: { item: Progress['labs'][number] }) {
  const { lab, source, score, archived, guided } = item
  const last = source?.rows.at(-1)
  const subject = lab.pairs[0][0]
  return (
    <article className={'discovery-print tone-' + subject}>
      <div className="print-art">
        <LabDrawing lab={lab} />
        <span>{[...new Set(lab.pairs.map((p) => subjects[p[0] as Subject]))].join(' · ')}</span>
      </div>
      <div className="print-copy">
        <h3>{lab.title}</h3>
        <p>{last?.note || source?.conclusion || lab.objective}</p>
        <small>
          {score === 2
            ? 'Mastered'
            : score !== undefined
              ? score + ' / 2 checks passed'
              : guided
                ? 'Guide complete'
                : lab.topic}
        </small>
        {last && (
          <details>
            <summary>
              {archived ? 'Notebook · ' : ''}Trial {source?.rows.length} readings
            </summary>
            <dl>
              {Object.entries(last.cells).map(([label, val]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
        <Link to={labRoute(lab.id, last?.mode === 'experiment')}>
          Revisit lab <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  )
}

export function Discoveries({ sessions }: { sessions: Sessions }) {
  const store = useStudent()
  const { data, error, retry } = useSummary()
  const report = progress(sessions, store?.entries, data)
  const [params, update] = useSearchParams()
  const badges = params.get('view') === 'badges'
  const key = params.get('subject')
  const filter = report.emblems.find((e) => e.subject === key)?.subject ?? ''
  const [text, search] = useState('')
  const matches = report.collection.filter(
    ({ lab, source }) =>
      (!filter || lab.pairs.some((p) => p.startsWith(filter))) &&
      [lab.title, lab.topic, source?.rows.at(-1)?.note, source?.conclusion]
        .join(' ')
        .toLowerCase()
        .includes(text.trim().toLowerCase()),
  )
  const active = report.emblems.find((e) => e.subject === filter)
  const next = active?.next
  const suggested = report.labs
    .filter(
      ({ lab, discovered }) =>
        !discovered && (!filter || lab.pairs.some((p) => p.startsWith(filter))),
    )
    .slice(0, 3)
  return (
    <div className="discoveries">
      <div className="progress-back">
        <Link to="/">
          <ArrowLeft size={16} />
          Simulation library
        </Link>
        <Link to="/student">
          {store ? 'Back to My labs' : 'Sign in for mastery'} <ArrowUpRight size={15} />
        </Link>
      </div>
      <h1>My discoveries</h1>
      <ProgressBanner report={report} name={store?.student.name} grade={store?.student.grade} />
      {error ? (
        <p role="alert">
          {error} Showing available trials. <button onClick={retry}>Retry checks</button>
        </p>
      ) : store && !data ? (
        <p role="status">Checking your latest quiz and challenge results…</p>
      ) : null}
      <h2>{data ? 'Subject mastery' : 'Subject discoveries'}</h2>
      <p className="progress-info">
        {data
          ? 'Pass the quiz and challenge in the same lab to master it. Only the latest results count.'
          : store
            ? 'Collected labs with recorded trials.'
            : 'Guest discoveries last until you refresh or end this session. Sign in to track mastery.'}{' '}
        Select a subject to filter your collection.
      </p>
      <SubjectEmblems
        report={report}
        verified={!!data}
        filter={filter}
        choose={(key) => {
          search('')
          update(key === filter ? {} : { subject: key }, { replace: true })
        }}
      />
      {data && next && (
        <Link className="next-check" to={labRoute(next.lab.id)}>
          {next.score === 1 ? 'Finish the second check in ' : 'Try the checks in '}
          {next.lab.title} <ArrowRight size={15} />
        </Link>
      )}
      <div className="progress-tools">
        <div role="group" aria-label="Discovery views">
          <button aria-pressed={!badges} onClick={() => update({}, { replace: true })}>
            Collection · {report.collection.length}
          </button>
          <button
            aria-pressed={badges}
            onClick={() => update({ view: 'badges' }, { replace: true })}
          >
            Badges · {report.earned.length}/{report.awards.length}
          </button>
        </div>
        {!badges && !!report.collection.length && (
          <label>
            <Search size={17} />
            <input
              type="search"
              aria-label="Search discoveries"
              placeholder="Search discoveries"
              value={text}
              onChange={(e) => search(e.target.value)}
            />
          </label>
        )}
      </div>
      {badges ? (
        <BadgeShelf report={report} guest={!store} />
      ) : (
        <>
          {active && (
            <button className="clear-subject" onClick={() => update({}, { replace: true })}>
              {subjects[active.subject]} · Show all subjects
            </button>
          )}
          {matches.length ? (
            <div className="print-grid">
              {matches.map((item) => (
                <DiscoveryCard key={item.lab.id} item={item} />
              ))}
            </div>
          ) : text.trim() ? (
            <p role="status">No discoveries match your search.</p>
          ) : (
            <>
              <h3>
                {!report.collection.length ? 'Collect your first discovery' : 'Start a new subject'}
              </h3>
              <p className="progress-info">
                Record an observation to reveal a lab card with your readings.
              </p>
              <div className="print-grid">
                {suggested.map(({ lab }) => (
                  <Link
                    className={'discovery-suggestion tone-' + lab.pairs[0][0]}
                    key={lab.id}
                    to={labRoute(lab.id)}
                  >
                    <LabDrawing lab={lab} />
                    <b>{lab.title}</b>
                    <ArrowRight size={17} />
                  </Link>
                ))}
              </div>
            </>
          )}
        </>
      )}
      <details className="discovery-rules">
        <summary>
          <BookOpen size={17} />
          How discoveries work
        </summary>
        <p>
          Each lab adds one card when you record a trial or master both checks. Cards show the last
          trial in your workspace, falling back to a saved notebook entry when the workspace has no
          readings. Removing the last evidence removes the card.
        </p>
        <p>
          A shared lab counts once in each relevant subject and once in your collection. Mastery
          ranks start at one lab for Explorer, five for Specialist, ten for Expert and every lab for
          Complete.
        </p>
      </details>
    </div>
  )
}
