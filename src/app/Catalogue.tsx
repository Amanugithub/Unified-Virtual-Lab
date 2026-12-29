import { useRef, useEffect, memo } from 'react'
import { NextLab } from '../learning/NextLab'
import { Orbit as GuideOrbit } from '../student/Orbit'
import {
  LibraryNav,
  PathCard,
  PathGuide,
  PathList,
  Favorite,
  useFavorites,
  type Collection,
} from './Library'
import type { Sessions } from '../framework/contracts'
import { Dropdown } from '../framework/Dropdown'
import { FeaturedScene } from '../components/FeaturedScene'
import { LabTile } from '../components/LabPreview'
import './gallery.css'
import { List, Layers, Search, Orbit, FlaskConical, ChartSpline, LayoutGrid } from 'lucide-react'
import {
  catalogue,
  initialFilters,
  matches,
  subjects,
  type Filters,
  type Subject,
} from '../simulations/catalogue'

const Tile = memo(LabTile)
const icons = { P: Orbit, M: ChartSpline, C: FlaskConical }
const keys = ['', 'P', 'C', 'M'] as const

const methods: Record<string, number[]> = {
  'Plot & compare': [
    116, 114, 109, 96, 100, 93, 94, 79, 80, 86, 89, 63, 69, 72, 73, 74, 56, 57, 58, 60, 41, 42, 43,
    44, 2, 5, 6, 7, 16, 18, 23, 29,
  ],
  'Build & transform': [
    119, 120, 111, 106, 107, 101, 102, 92, 78, 82, 85, 88, 90, 65, 68, 71, 75, 49, 51, 53, 55, 59,
    36, 37, 39, 45, 4, 19, 21, 22, 25,
  ],
  'Run an experiment': [
    117, 118, 112, 113, 115, 108, 110, 99, 104, 105, 91, 95, 83, 84, 87, 66, 67, 70, 48, 50, 52, 54,
    38, 40, 3, 8, 10, 13, 14, 15, 20, 28, 30,
  ],
  'Explore motion & forces': [
    97, 98, 103, 76, 77, 81, 61, 62, 64, 46, 47, 31, 32, 33, 34, 35, 1, 9, 11, 12, 17, 24, 26, 27,
  ],
}
function category(pairs: string[], byGrade: boolean) {
  const labels = [
    ...new Set(
      pairs.map((pair) => (byGrade ? 'Grade ' + pair.slice(1) : subjects[pair[0] as Subject])),
    ),
  ]
  return labels.length === 1 ? labels[0] : byGrade ? 'Both grades' : 'Across subjects'
}
export function Catalogue({
  filters,
  library,
  sessions,
  onChange,
}: {
  library: ReturnType<typeof useFavorites>
  sessions: Sessions
  filters: Filters
  onChange: (v: Filters) => void
}) {
  const search = useRef<HTMLInputElement>(null)
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.altKey &&
        event.shiftKey &&
        !event.metaKey &&
        !event.ctrlKey &&
        event.code === 'KeyF' &&
        search.current &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault()
        search.current.focus()
        search.current.select()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  const { favorites, toggle, temporary } = library
  const current = filters.collection ?? 'Browse'
  const recent = Array.from(sessions.keys()).reverse()
  const choose = (collection: Collection, path?: number) =>
    onChange({ ...initialFilters, layout: filters.layout, collection, path })
  const source =
    current === 'Favorites'
      ? catalogue.filter((l) => favorites.includes(l.id))
      : current === 'Recently visited'
        ? recent.flatMap((id) => catalogue.filter((l) => l.id === id))
        : catalogue
  const rows = source
    .map((lab) => ({ ...lab, pairs: matches(lab, filters) }))
    .filter((lab) => lab.pairs.length)
  const active = Boolean(filters.query.trim() || filters.subject || filters.grade)
  const { layout = 'gallery', group = 'all' } = filters
  const groups = new Map<string, typeof rows>()
  if (group === 'az') rows.sort((a, b) => a.title.localeCompare(b.title))
  for (const lab of rows) {
    const key =
      group === 'method'
        ? (Object.keys(methods).find((k) => methods[k].includes(+lab.activity.slice(4))) ?? 'Other')
        : group === 'subject' || group === 'grade'
          ? category(lab.pairs, group === 'grade')
          : ''
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(lab)
  }
  return (
    <>
      <div className="title library-heading">
        <h1>{current === 'Learning paths' ? 'Learning paths' : 'Simulation library'}</h1>
        {current !== 'Learning paths' && (
          <label className="search">
            <Search size={19} />
            <input
              ref={search}
              aria-keyshortcuts="Alt+Shift+F"
              title="Search simulations (Alt + Shift + F)"
              aria-label="Search simulations"
              type="search"
              placeholder="Search simulations or topics"
              value={filters.query}
              onChange={(e) => onChange({ ...filters, query: e.target.value })}
            />
          </label>
        )}
      </div>
      <LibraryNav
        current={current}
        choose={choose}
        count={favorites.length}
        recent={recent.length}
      />
      {temporary && (
        <p role="status">Your browser can’t keep these stars after you leave this page.</p>
      )}
      {current === 'Favorites' && (
        <p className="collection-note">Star a lab to keep it here. Remove its star to forget it.</p>
      )}
      {current === 'Recently visited' && (
        <p className="collection-note">
          Your most recent labs. Reopen one to continue with your observations.
        </p>
      )}
      {current === 'Learning paths' ? (
        filters.path === undefined ? (
          <PathList
            sessions={sessions}
            filters={filters}
            update={onChange}
            open={(path) => onChange({ ...filters, path })}
          />
        ) : (
          <PathGuide
            index={filters.path}
            sessions={sessions}
            back={() => onChange({ ...filters, path: undefined })}
          />
        )
      ) : (
        <>
          {!active && current === 'Browse' && (
            <div className="discovery">
              <FeaturedScene />
              <PathCard index={0} sessions={sessions} open={() => choose('Learning paths', 0)} />
            </div>
          )}
          {!active && current === 'Browse' && <NextLab sessions={sessions} />}
          <div className="library-tools">
            <div className="filters">
              <div role="group" aria-label="Subject" className="subjects">
                {keys.map((key) => {
                  const Icon = key ? icons[key] : LayoutGrid
                  return (
                    <button
                      key={key}
                      aria-pressed={filters.subject === key}
                      data-subject={key}
                      onClick={() => onChange({ ...filters, subject: key })}
                    >
                      <Icon size={17} />
                      {key ? subjects[key] : 'All subjects'}
                    </button>
                  )
                })}
              </div>
              <Dropdown
                className="grade"
                label="Grade"
                value={filters.grade || 'all'}
                options={['all', '11', '12'].map((value) => ({
                  value,
                  label: value === 'all' ? 'All grades' : 'Grade ' + value,
                }))}
                onChange={(value) => onChange({ ...filters, grade: value === 'all' ? '' : value })}
              />
            </div>
            <div className="results">
              <span role="status">
                {rows.length} {rows.length === 1 ? 'simulation' : 'simulations'}
              </span>
              {active && (
                <button
                  onClick={() =>
                    onChange({ ...initialFilters, layout, group, collection: current })
                  }
                >
                  Clear filters
                </button>
              )}
            </div>
            <div className="browse-bar">
              <div className="group-controls" role="group" aria-label="Organize simulations">
                <Layers size={17} />
                {(['all', 'method', 'subject', 'grade', 'az'] as const).map((key, i) => (
                  <button
                    key={key}
                    aria-pressed={group === key}
                    onClick={() => onChange({ ...filters, group: key })}
                  >
                    {['All labs', 'By activity', 'By subject', 'By grade', 'A–Z'][i]}
                  </button>
                ))}
              </div>
              <div className="layout-controls" role="group" aria-label="Layout">
                <button
                  title="Gallery"
                  aria-label="Gallery"
                  aria-pressed={layout === 'gallery'}
                  onClick={() => onChange({ ...filters, layout: 'gallery' })}
                >
                  <LayoutGrid size={18} />
                </button>
                <button
                  title="Compact list"
                  aria-label="Compact list"
                  aria-pressed={layout === 'compact'}
                  onClick={() => onChange({ ...filters, layout: 'compact' })}
                >
                  <List size={19} />
                </button>
              </div>
            </div>
          </div>
          {rows.length ? (
            <div className={'shelves ' + layout}>
              {[...groups].map(([name, labs]) => (
                <section key={name + group}>
                  {name && (
                    <h2>
                      {name}
                      <span>{labs.length}</span>
                    </h2>
                  )}
                  <ul className="catalogue">
                    {labs.map((lab, index) => (
                      <li key={lab.id} style={{ animationDelay: Math.min(index, 6) * 35 + 'ms' }}>
                        <Tile lab={lab} />
                        <Favorite lab={lab} saved={favorites.includes(lab.id)} toggle={toggle} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <div className="panel empty">
              <GuideOrbit mood="puzzled" />
              <h2>
                {!active && !source.length
                  ? current === 'Favorites'
                    ? 'No favorites yet'
                    : 'No visits yet'
                  : 'No matching simulations'}
              </h2>
              {!active && !source.length ? (
                <>
                  <p>
                    {current === 'Favorites'
                      ? 'Tap the star on a lab to keep it here for your next experiment.'
                      : 'Open a lab and it’ll appear here, ready for your next trial.'}
                  </p>
                  <button className="primary" onClick={() => choose('Browse')}>
                    Browse simulations
                  </button>
                </>
              ) : (
                <p>Try a shorter search or clear the filters to see more labs.</p>
              )}
            </div>
          )}
        </>
      )}
    </>
  )
}
