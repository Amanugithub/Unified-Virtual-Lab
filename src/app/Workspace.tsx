import { useEffect, useState } from 'react'
import { registry } from '../simulations/registry'
import type { Lab as LabComponent } from '../framework/Lab'
import { checkDefinition, type Definition, type Sessions } from '../framework/contracts'
import { Link, NavLink, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { catalogue } from '../simulations/catalogue'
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
      <p>Check the link or choose a lab from the library.</p>
    </>
  )
}
export function Workspace({ sessions }: { sessions: Sessions }) {
  const { id, mode } = useParams()
  const lab = catalogue.find((entry) => entry.id === id)
  if (!lab || !(mode === 'explore' || mode === 'experiment')) return <UnknownRoute />
  const load = registry[lab.id]
  return (
    <>
      <Back />
      <div className="workspace-head">
        <div>
          <Curriculum pairs={lab.pairs} />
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
        Could not load {lab.title}. Retry the connection. Refreshing the page clears this session.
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
  if (!loaded) return <p role="status">Loading {lab.title}…</p>
  return (
    <loaded.Lab
      key={String(guided)}
      def={loaded.definition}
      sessions={sessions}
      guided={guided}
      objective={lab.objective}
    />
  )
}
