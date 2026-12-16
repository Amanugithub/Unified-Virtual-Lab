import { FeaturedScene } from '../components/FeaturedScene'
import { registry } from '../simulations/registry'
import { Link } from 'react-router'
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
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
import { Curriculum } from '../components/Curriculum'

const icons = { P: Orbit, M: ChartSpline, C: FlaskConical }
const keys = ['', 'P', 'C', 'M'] as const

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
        <label className="grade">
          <select
            aria-label="Grade"
            value={filters.grade}
            onChange={(e) => onChange({ ...filters, grade: e.target.value })}
          >
            <option value="">All grades</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      <div className="results">
        <span role="status">
          {rows.length} {rows.length === 1 ? 'simulation' : 'simulations'}
        </span>
        {active && <button onClick={() => onChange(initialFilters)}>Clear filters</button>}
      </div>
      {rows.length ? (
        <ul className="panel catalogue">
          {rows.map((lab, index) => {
            const subject = lab.pairs[0][0] as Subject
            const Icon = icons[subject]
            return (
              <li key={lab.id} style={{ animationDelay: Math.min(index, 6) * 35 + 'ms' }}>
                <Link to={'/lab/' + lab.id + '/explore'}>
                  <span className={'symbol ' + subject}>
                    <Icon size={23} />
                  </span>
                  <div>
                    <strong>{lab.title}</strong>
                    {registry[lab.id] && <span className="live-label">Live</span>}
                    <span className="topic">{lab.topic}</span>
                  </div>
                  <Curriculum pairs={lab.pairs} />
                  <ChevronRight className="chevron" size={19} />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="panel empty">
          <h2>No matching simulations</h2>
          <p>Try a different topic, subject or grade.</p>
        </div>
      )}
    </>
  )
}
