import { SoundProvider, SoundSettings, SoundSwitch } from './Sounds'
import { Discoveries } from '../student/Discoveries'
import { Orbit } from '../student/Orbit'
import {
  ApiError,
  StudentContext,
  StudentStore,
  request,
  problem,
  useStudent,
  type Student,
} from '../student/store'
import { AccountForm } from '../student/account'
import { Dashboard } from '../student/Dashboard'
import '../student/student.css'
import { useFavorites } from './Library'
import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import { CircleHelp, X } from 'lucide-react'
import { initialFilters } from '../simulations/catalogue'
import { Catalogue } from './Catalogue'
import { Workspace, UnknownRoute } from './Workspace'

import type { Sessions } from '../framework/contracts'

function Header({ end }: { end: () => void }) {
  const store = useStudent()
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <header>
      <div className="wrap bar">
        <Link to="/" className="brand">
          <img src="./brand.svg" alt="" width="37" height="37" />
          Unified Virtual Lab
        </Link>
        <div className="header-actions">
          <Link className="account-link" to="/student">
            {store ? 'My labs' : 'Sign in'}
          </Link>
          <button onClick={end}>{store ? 'Sign out' : 'End session'}</button>
          <SoundSwitch />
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
          <SoundSettings />
          <p>
            Pick one setting to change. What do you think will happen? Try it in Explore, or follow
            a guide in Experiment. Your settings and observations move with you.
          </p>
          <p>
            Follow the required observations in Experiment. Only this attempt counts. Ask Orbit for
            a hint if you get stuck.
          </p>
          <p>
            Use Compare trials to see two observations side by side. Select Differences only to
            focus on changed readings.
          </p>
          <p>
            Reset restores model settings. Clear table removes this lab’s observations.{' '}
            {store ? (
              'Open My labs to check sync, review results or manage your notebook. Sign out on shared computers.'
            ) : (
              <>
                Refresh or end session clears your visits, observations and progress. Starred labs
                stay on this device until you remove their stars. Download your report before
                leaving.
              </>
            )}
          </p>
        </dialog>
      </div>
    </header>
  )
}

const marker = 'uvl.signedIn'
export function App() {
  const [welcome, setWelcome] = useState(false)
  useEffect(() => {
    if (!welcome) return
    const timer = window.setTimeout(() => setWelcome(false), 2600)
    return () => window.clearTimeout(timer)
  }, [welcome])
  const [store, setStore] = useState<StudentStore | null>(null)
  const [loading, wait] = useState(() => {
    try {
      return !!localStorage.getItem(marker)
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (!loading) return
    let active = true
    async function resume() {
      try {
        const current = new StudentStore(await request<Student>('account'))
        if (!active) return
        await current.load()
        if (active) setStore(current)
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) localStorage.removeItem(marker)
      } finally {
        if (active) wait(false)
      }
    }
    void resume()
    return () => {
      active = false
    }
  }, [loading])
  useEffect(() => {
    if (!store) return
    const sync = () => void store.flush()
    window.addEventListener('online', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.removeEventListener('online', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [store])
  // The initial HTML keeps the same animation running throughout session restore.
  if (loading) return null
  return (
    <StudentContext.Provider value={store}>
      {welcome && store && (
        <div className="orbit-welcome" role="status">
          <Orbit mood="celebrating" />
          Signed in
        </div>
      )}
      <Shell
        key={store?.student.id ?? 'guest'}
        switchAccount={(s) => {
          store?.stop()
          setWelcome(Boolean(s))
          setStore(s)
          try {
            if (s) localStorage.setItem(marker, '1')
            else localStorage.removeItem(marker)
          } catch {
            /* Session remains usable without local storage. */
          }
        }}
      />
    </StudentContext.Provider>
  )
}
function Shell({ switchAccount }: { switchAccount: (s: StudentStore | null) => void }) {
  const store = useStudent()
  const exit = () => {
    switchAccount(null)
    navigate('/', { replace: true })
  }
  async function logout() {
    if (!store) return
    await store.flush()
    if (
      store.dirty &&
      !window.confirm(
        'Unsynced changes may remain on this device until you sign back in. Sign out?',
      )
    )
      return
    try {
      await store.call('auth/logout', 'POST', {})
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 401)) {
        window.alert(problem(e) + ' You are still signed in.')
        return
      }
    }
    exit()
  }

  // A new key prevents the previous workspace from writing into a fresh session during navigation.
  const [session, setSession] = useState(() => ({ id: 0, labs: new Map() as Sessions }))
  const guest = useFavorites()
  const library = store
    ? { toggle: store.toggle, favorites: store.favorites, temporary: false }
    : guest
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
    <SoundProvider key={session.id}>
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
          if (store) return void logout()
          if (
            !window.confirm(
              'End this session? Your observations, settings and progress will be cleared. Download any reports you want to keep first.',
            )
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
                sessions={store?.labs ?? session.labs}
                filters={filters}
                onChange={setFilters}
              />
            }
          />
          <Route
            path="/lab/:id/:mode"
            element={
              <Workspace
                pathIndex={filters.path}
                library={library}
                sessions={store?.labs ?? session.labs}
              />
            }
          />
          <Route
            path="/student"
            element={
              store ? (
                <Dashboard store={store} exit={exit} />
              ) : (
                <AccountForm start={switchAccount} />
              )
            }
          />
          <Route
            path="/discoveries"
            element={<Discoveries sessions={store?.labs ?? session.labs} />}
          />
          <Route path="*" element={<UnknownRoute />} />
        </Routes>
      </main>
    </SoundProvider>
  )
}
