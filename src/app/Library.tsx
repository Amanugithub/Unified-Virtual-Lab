import { useSounds } from './Sounds'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  Star,
  Check,
  Route,
  History,
  LibraryBig,
  Search,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react'
import { catalogue, type Filters, type Simulation } from '../simulations/catalogue'
import { LabDrawing } from '../components/LabPreview'
import { paths } from './paths'
import type { Sessions } from '../framework/contracts'
import './library.css'

const key = 'uvl.favorites.v1'
export function useFavorites() {
  const [favorites, set] = useState<string[]>(() => {
    try {
      const values: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
      return catalogue
        .filter((l) => Array.isArray(values) && values.includes(l.id))
        .map((l) => l.id)
    } catch {
      return []
    }
  })
  const [temporary, warn] = useState(false)
  function toggle(id: string) {
    const next = favorites.includes(id) ? favorites.filter((x) => x !== id) : [...favorites, id]
    set(next)
    try {
      if (next.length) localStorage.setItem(key, JSON.stringify(next))
      else localStorage.removeItem(key)
      warn(false)
    } catch {
      warn(true)
    }
  }
  return { favorites, toggle, temporary }
}
export function Favorite({
  lab,
  saved,
  toggle,
}: {
  lab: Simulation
  saved: boolean
  toggle: (id: string) => void
}) {
  const { play } = useSounds()
  return (
    <button
      type="button"
      className="save-lab"
      aria-pressed={saved}
      title={saved ? 'Remove from favorites' : 'Add to favorites'}
      aria-label={'Favorite ' + lab.title}
      onClick={() => {
        toggle(lab.id)
        if (!saved) play('favorite')
      }}
    >
      <Star size={18} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
export const collections = ['Browse', 'Favorites', 'Recently visited', 'Learning paths'] as const
export type Collection = (typeof collections)[number]
export function LibraryNav({
  current,
  choose,
  count,
  recent,
}: {
  current: Collection
  choose: (c: Collection) => void
  count: number
  recent: number
}) {
  return (
    <div className="collections" role="group" aria-label="My library">
      {collections.map((name, i) => {
        const Icon = [LibraryBig, Star, History, Route][i]
        return (
          <button key={name} aria-pressed={current === name} onClick={() => choose(name)}>
            <Icon size={17} />
            {name}
            <span aria-hidden="true">{[catalogue.length, count, recent, paths.length][i]}</span>
          </button>
        )
      })}
    </div>
  )
}
export function PathList({
  sessions,
  filters,
  update,
  open,
}: {
  sessions: Sessions
  filters: Filters
  update: (filters: Filters) => void
  open: (index: number) => void
}) {
  const { query, visitedPaths = false } = filters
  const results = paths
    .map((path, index) => ({ path, index }))
    .filter(({ path }) => {
      const keywords = [path.title, path.question, ...path.labs.flatMap((l) => [l.title, l.topic])]
        .join(' ')
        .toLowerCase()
      return (
        keywords.includes(query.trim().toLowerCase()) &&
        (!visitedPaths || path.labs.some((l) => sessions.has(l.id)))
      )
    })
  return (
    <>
      <div className="path-tools">
        <label className="search">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search learning paths"
            placeholder="Find a path, lab or topic"
            value={query}
            onChange={(e) => update({ ...filters, query: e.target.value })}
          />
        </label>
        <button
          aria-pressed={visitedPaths}
          onClick={() => update({ ...filters, visitedPaths: !visitedPaths })}
        >
          <History size={16} />
          Visited paths
        </button>
        <small role="status">
          {results.length} of {paths.length} paths
        </small>
      </div>
      {results.length ? (
        <div className="path-grid">
          {results.map(({ path, index }) => (
            <PathCard
              key={path.title}
              index={index}
              sessions={sessions}
              open={() => open(index)}
              list
            />
          ))}
        </div>
      ) : (
        <div className="panel empty">
          <h2>No paths found</h2>
          <button
            className="primary"
            onClick={() => {
              update({ ...filters, query: '', visitedPaths: false })
            }}
          >
            Show all paths
          </button>
        </div>
      )}
    </>
  )
}

export function PathCard({
  index,
  sessions,
  open,
  list = false,
}: {
  list?: boolean
  index: number
  sessions: Sessions
  open: () => void
}) {
  const path = paths[index]
  const done = path.labs.filter((l) => sessions.get(l.id)?.complete).length
  return (
    <button className={'path-card tone-' + (index % 3)} onClick={open}>
      {list && (
        <span className="path-cover" aria-hidden="true">
          <LabDrawing lab={path.labs[0]} />
          <span>{String(index + 1).padStart(2, '0')}</span>
          <ArrowRight size={19} />
        </span>
      )}
      {!list && (
        <span className="path-tag">
          <Route size={17} /> Learning path <ArrowRight size={18} />
        </span>
      )}
      {!list && index === 0 && (
        <svg className="path-flight" aria-hidden="true">
          <svg viewBox="0 0 350 100" preserveAspectRatio="none">
            <path
              d="M0 82Q175 -54 350 82"
              fill="none"
              stroke="#c5baff"
              strokeDasharray="4 6"
              strokeWidth="2"
            />
            <path
              d="M0 82Q175 -54 350 82"
              fill="none"
              stroke="#f9c88b"
              strokeWidth="3"
              className="flight-trail"
              pathLength="1"
            />
          </svg>
          {[
            [18, 69],
            [96, 28],
            [175, 14],
            [254, 28],
            [332, 69],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={(x / 350) * 100 + '%'}
              cy={y + '%'}
              r="5"
              fill={sessions.get(path.labs[i].id)?.complete ? '#7af2cd' : '#fff'}
              stroke="#6154a2"
              strokeWidth="2"
            />
          ))}
        </svg>
      )}
      <strong>{path.title}</strong>
      <span>{path.question}</span>
      <span className="steps">
        {path.labs.map((l) => (
          <i key={l.id} className={sessions.get(l.id)?.complete ? 'done' : ''} />
        ))}
        <small>
          {done} / {path.labs.length} complete
        </small>
      </span>
    </button>
  )
}
export function PathGuide({
  index,
  sessions,
  back,
}: {
  index: number
  sessions: Sessions
  back: () => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    if ((heading.current?.getBoundingClientRect().top ?? 0) < 0) window.scrollTo(0, 0)
  }, [index])
  const { title, question, labs } = paths[index]
  const next = labs.find((l) => !sessions.get(l.id)?.complete)
  return (
    <section className="path-guide">
      <button onClick={back}>
        <ArrowLeft size={17} /> All paths
      </button>
      <div className="path-intro">
        <span className="eyebrow">
          <Route size={17} /> Learning path ·{' '}
          {labs.filter((l) => sessions.get(l.id)?.complete).length} of {labs.length} complete
        </span>
        <h2 ref={heading} tabIndex={-1}>
          {title}
        </h2>
        <p>{question}</p>
        <p>
          {next
            ? 'Complete each experiment to mark its step. You can revisit any lab.'
            : 'You completed every step. Revisit a lab to test a new idea.'}
        </p>
      </div>
      {labs.map((lab, i) => (
        <Link
          data-step={sessions.get(lab.id)?.complete ? 'done' : lab === next ? 'next' : 'pending'}
          key={lab.id}
          to={'/lab/' + lab.id + '/experiment'}
        >
          <b>
            {sessions.get(lab.id)?.complete ? <Check aria-label="Completed" size={19} /> : i + 1}
          </b>
          <span>
            <strong>{lab.title}</strong>
            {lab.objective}
          </span>
          <small>
            {sessions.get(lab.id)?.complete ? 'Review' : lab === next ? 'Next step' : 'Open'}
          </small>
          <ChevronRight size={17} />
        </Link>
      ))}
    </section>
  )
}
