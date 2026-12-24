import { useFavorites } from './Library'
import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { CircleHelp, X } from 'lucide-react'
import { initialFilters } from '../simulations/catalogue'
import { Catalogue } from './Catalogue'
import { Workspace, UnknownRoute } from './Workspace'

import type { Sessions } from '../framework/contracts'

function Header({ end }: { end: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <header>
      <div className="wrap bar">
        <Link to="/" className="brand">
          <img src="./brand.svg" alt="" width="37" height="37" />
          Unified Virtual Lab
        </Link>
        <div className="header-actions">
          <button onClick={end}>End session</button>
          <button className="help" onClick={() => dialog.current?.showModal()}>
            <CircleHelp size={19} /> Help
          </button>
        </div>
        <dialog ref={dialog} aria-labelledby="help-title">
          <form method="dialog">
            <button aria-label="Close">
              <X />
            </button>
          </form>
          <h2 id="help-title">Using the lab</h2>
          <p>
            Choose a lab from the library. Explore freely or switch to Experiment for guided steps.
            Both modes share settings and observations.
          </p>
          <p>
            Record at least two different trials in Experiment. Only the current attempt counts
            toward completion. Answer prompts aloud or on paper.
          </p>
          <p>
            Use Compare trials to see two observations side by side. Select Differences only to
            focus on changed readings.
          </p>
          <p>
            Reset restores model settings. Clear table removes this lab’s observations. Refresh or
            end session clears your visits, observations and progress. Starred labs stay on this
            device until you remove their stars. Download your report before leaving.
          </p>
        </dialog>
      </div>
    </header>
  )
}

export function App() {
  // A new key prevents the previous workspace from writing into a fresh session during navigation.
  const [session, setSession] = useState(() => ({ id: 0, labs: new Map() as Sessions }))
  const library = useFavorites()
  const navigate = useNavigate()
  const [filters, setFilters] = useState(initialFilters)
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const title = main.current?.querySelector('h1')?.textContent
    document.title = title + ' · Unified Virtual Lab'
    main.current?.focus({ preventScroll: true })
    document.documentElement.scrollTop = 0
  }, [pathname])
  return (
    <>
      <a
        href="#content"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <Header
        end={() => {
          if (
            !window.confirm('End this session and clear all observations, settings and progress?')
          )
            return
          setSession((previous) => ({ id: previous.id + 1, labs: new Map() }))
          setFilters(initialFilters)
          navigate('/', { replace: true })
        }}
      />
      <main ref={main} className="wrap" tabIndex={-1} id="content">
        <Routes key={session.id}>
          <Route
            path="/"
            element={
              <Catalogue
                library={library}
                sessions={session.labs}
                filters={filters}
                onChange={setFilters}
              />
            }
          />
          <Route
            path="/lab/:id/:mode"
            element={
              <Workspace pathIndex={filters.path} library={library} sessions={session.labs} />
            }
          />
          <Route path="*" element={<UnknownRoute />} />
        </Routes>
      </main>
    </>
  )
}
