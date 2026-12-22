import { Dropdown } from '../framework/Dropdown'
import { FeaturedScene } from '../components/FeaturedScene'
import { LabTile } from '../components/LabPreview'
import './gallery.css'
import { Link } from 'react-router'
import {
  ArrowRight,
  List,
  Layers,
  Search,
  Orbit,
  FlaskConical,
  ChartSpline,
  LayoutGrid,
} from 'lucide-react'
import {
  catalogue,
  initialFilters,
  matches,
  subjects,
  type Filters,
  type Subject,
} from '../simulations/catalogue'

const icons = { P: Orbit, M: ChartSpline, C: FlaskConical }
const keys = ['', 'P', 'C', 'M'] as const

const methods: Record<string, number[]> = {
  'Plot & compare': [56, 57, 58, 60, 41, 42, 43, 44, 2, 5, 6, 7, 16, 18, 23, 29],
  'Build & transform': [49, 51, 53, 55, 59, 36, 37, 39, 45, 4, 19, 21, 22, 25],
  'Run an experiment': [48, 50, 52, 54, 38, 40, 3, 8, 10, 13, 14, 15, 20, 28, 30],
  'Explore motion & forces': [46, 47, 31, 32, 33, 34, 35, 1, 9, 11, 12, 17, 24, 26, 27],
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
  onChange,
}: {
  filters: Filters
  onChange: (v: Filters) => void
}) {
  const rows = catalogue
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
      {!active && (
        <section className="feature" aria-label="Featured lab">
          <FeaturedScene />
          <div className="eyebrow">
            Featured lab <span>·</span> Physics 11
          </div>
          <h2>Free Fall</h2>
          <p>How does release height affect the time it takes a ball to fall?</p>
          <Link className="primary" to="/lab/SIM-PH-03/explore">
            Open lab <ArrowRight size={17} />
          </Link>
        </section>
      )}
      <div className="title">
        <h1>Simulation library</h1>
        <label className="search">
          <Search size={19} />
          <input
            aria-label="Search simulations"
            type="search"
            placeholder="Search simulations or topics"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
          />
        </label>
      </div>
      <div className="filters">
        <div role="group" aria-label="Subject" className="subjects">
          {keys.map((key) => {
            const Icon = key ? icons[key] : LayoutGrid
            return (
              <button
                key={key}
                aria-pressed={filters.subject === key}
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
          <button onClick={() => onChange({ ...initialFilters, layout, group })}>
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
                    <LabTile lab={lab} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="panel empty">
          <h2>No matching simulations</h2>
          <p>Try a different topic, subject or grade.</p>
        </div>
      )}
    </>
  )
}
