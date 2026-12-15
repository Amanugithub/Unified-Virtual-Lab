import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { CircleHelp, X } from 'lucide-react'
import { initialFilters } from '../simulations/catalogue'
import { Catalogue } from './Catalogue'
import { Workspace, UnknownRoute } from './Workspace'

function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <header>
      <div className="wrap bar">
        <Link to="/" className="brand">
          <img src="./brand.svg" alt="" width="37" height="37" />
          Unified Virtual Lab
        </Link>
        <button className="help" onClick={() => dialog.current?.showModal()}>
          <CircleHelp size={19} /> Help
        </button>
        <dialog ref={dialog} aria-labelledby="help-title">
          <form method="dialog">
            <button aria-label="Close">
              <X />
            </button>
          </form>
          <h2 id="help-title">Using the lab</h2>
          <p>
            Search by name or topic, or choose a subject and grade. Open a lab to see its learning
            objective.
          </p>
          <p>
            Free Fall includes a preview of Explore and Experiment. The readings are examples. Live
            simulations and recording are coming later.
          </p>
          <p>No sign-in is needed. Refreshing clears your filters.</p>
        </dialog>
      </div>
    </header>
  )
}

export function App() {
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
      <Header />
      <main ref={main} className="wrap" tabIndex={-1} id="content">
        <Routes>
          <Route path="/" element={<Catalogue filters={filters} onChange={setFilters} />} />
          <Route path="/lab/:id/:mode" element={<Workspace />} />
          <Route path="*" element={<UnknownRoute />} />
        </Routes>
      </main>
    </>
  )
}
