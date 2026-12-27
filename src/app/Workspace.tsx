import { paths } from './paths'
import { Favorite, type useFavorites } from './Library'
import { useEffect, useState } from 'react'
import { registry } from '../simulations/registry'
import type { Lab as LabComponent } from '../framework/Lab'
import { checkDefinition, type Definition, type Sessions } from '../framework/contracts'
import { Link, NavLink, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { catalogue, type Subject } from '../simulations/catalogue'
import { Curriculum } from '../components/Curriculum'

function Back() {
  return (
    <Link className="back" to="/">
      <ArrowLeft size={18} /> Simulation library
    </Link>
  )
}
export function UnknownRoute() {
  return (
    <>
      <Back />
      <h1>Lab not found</h1>
      <p>
        This link doesn’t point to a lab we can open. Find it by title or topic in the simulation
        library.
      </p>
    </>
  )
}
export function Workspace({
  sessions,
  pathIndex,
  library,
}: {
  sessions: Sessions
  pathIndex?: number
  library: ReturnType<typeof useFavorites>
}) {
  const { id, mode } = useParams()
  const lab = catalogue.find((entry) => entry.id === id)
  if (!lab || !(mode === 'explore' || mode === 'experiment')) return <UnknownRoute />
  const load = registry[lab.id]
  const path = pathIndex === undefined ? undefined : paths[pathIndex]
  const index = path?.labs.indexOf(lab) ?? -1
  const next = path?.labs[index + 1]
  return (
    <>
      <div className="lab-return">
        <Back />
        <Favorite lab={lab} saved={library.favorites.includes(lab.id)} toggle={library.toggle} />
      </div>
      {path && index >= 0 && (
        <div className="path-position">
          <Link to="/">
            {path.title} · {index + 1} of {path.labs.length}
          </Link>
          {next ? (
            <Link to={'/lab/' + next.id + '/experiment'}>
              Next · {next.title} <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/">
              Review path <ArrowRight size={16} />
            </Link>
          )}
        </div>
      )}
      {library.temporary && <p role="status">Favorites are temporary on this device.</p>}
      <div className="workspace-head">
        <div>
          <Curriculum key={lab.id + mode} pairs={lab.pairs} illustrated />
          <h1>{lab.title}</h1>
        </div>
        {load && (
          <nav aria-label="Learning mode">
            {['Explore', 'Experiment'].map((name) => (
              <NavLink key={name} to={'/lab/' + id + '/' + name.toLowerCase()}>
                {name}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
      {load ? (
        <Loader
          key={lab.id}
          load={load}
          lab={lab}
          sessions={sessions}
          guided={mode === 'experiment'}
        />
      ) : (
        <section className="panel summary">
          <div className="eyebrow">{lab.topic}</div>
          <h2>Learning objective</h2>
          <p>{lab.objective}</p>
          <p>This simulation is in development.</p>
          <Link className="primary" to="/lab/SIM-PH-03/explore">
            Open Free Fall <ArrowRight size={17} />
          </Link>
        </section>
      )}
    </>
  )
}

function Loader({
  load,
  lab,
  guided,
  sessions,
}: {
  load: NonNullable<(typeof registry)[string]>
  lab: (typeof catalogue)[number]
  guided: boolean
  sessions: Sessions
}) {
  const [loaded, ready] = useState<{ definition: Definition; Lab: typeof LabComponent }>()
  const [error, fail] = useState(false)
  const [request, retry] = useState(0)
  useEffect(() => {
    let active = true
    Promise.all([load(), import('../framework/Lab')])
      .then(([{ default: def }, { Lab }]) => {
        checkDefinition(def, lab.id, lab.activity)
        if (active) ready({ definition: def, Lab })
      })
      .catch(() => {
        if (active) fail(true)
      })
    return () => {
      active = false
    }
  }, [load, lab, request])
  if (error)
    return (
      <div role="alert">
        We couldn’t open {lab.title}. Check your connection, then choose Retry. Refreshing clears
        guest work.
        <button
          onClick={() => {
            fail(false)
            retry(request + 1)
          }}
        >
          Retry
        </button>
        <Back />
      </div>
    )
  if (!loaded) return <p role="status">Setting up {lab.title}…</p>
  return (
    <loaded.Lab
      key={String(guided)}
      def={loaded.definition}
      subject={lab.pairs[0][0] as Subject}
      sessions={sessions}
      guided={guided}
      objective={lab.objective}
    />
  )
}
