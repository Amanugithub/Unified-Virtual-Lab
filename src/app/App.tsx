import { deferred } from './deferred'
import { OfflineLabs, ConnectionNotice } from './Offline'
import { CoachSession } from '../learning/CoachSession'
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
import '../student/student.css'
import { useFavorites } from './Library'
import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import {
  Award,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Keyboard,
  Lightbulb,
  Compass,
  Download,
  GitCompare,
  LogOut,
  UserRound,
  X,
} from 'lucide-react'
import { initialFilters } from '../simulations/catalogue'
import { Catalogue } from './Catalogue'
import { Workspace, UnknownRoute } from './Workspace'

import type { Sessions } from '../framework/contracts'
const Discoveries = deferred(() =>
  import('../student/Discoveries').then((module) => module.Discoveries),
)
const Dashboard = deferred(() => import('../student/Dashboard').then((module) => module.Dashboard))
const AccountForm = deferred(() =>
  import('../student/account').then((module) => module.AccountForm),
)

function Header({ end }: { end: () => void }) {
  const store = useStudent()
  const dialog = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
  const topics = [
    {
      icon: Compass,
      title: 'Explore a simulation',
      text: 'Choose a lab and change one setting. Predict the result, then try it. In timed labs, use Play above the scene or Step to advance one interval.',
    },
    {
      icon: Keyboard,
      title: 'Keyboard shortcuts',
      text: 'Press Alt + Shift + F to search the library. In a lab, Tab to the jump links for the simulation, parameters or observations. Focus a spin model to rotate with arrow keys, zoom with + and − or reset with Home.',
    },
    {
      icon: BookOpen,
      title: 'Follow a guided experiment',
      text: 'Switch to Experiment to see the required observations. Your settings and readings come with you. Only trials from the current attempt count toward the guide. Ask Orbit for a hint if you get stuck.',
    },
    {
      icon: GitCompare,
      title: 'Record and compare trials',
      text: 'Select Record observation, change one setting and record again. Choose Compare trials to line up the two readings. Turn on Differences only to see what changed.',
    },
    {
      icon: Lightbulb,
      title: 'Practice with Orbit',
      text: 'Open Try a challenge and select Practice with Orbit. Predict a reading, find an input and test it in the lab. Orbit’s pick helps you resume from the library. Practice resets on refresh or sign-out and never changes your mastery score.',
    },
    {
      icon: Download,
      title: 'Keep your work',
      text: store
        ? 'Open My labs to check sync, review results or manage your notebook. Sign out on shared computers. Reset restores model settings. Clear table removes this lab’s observations.'
        : 'Download your report before refreshing or ending your session. Both clear your visits, observations and progress. Stars stay on this device. Reset restores model settings. Clear table removes this lab’s observations.',
    },
  ]
  return (
    <header className="site-header">
      <div className="wrap site-nav">
        <Link
          to="/"
          className="lab-brand"
          aria-label="Unified Virtual Lab"
          title="Simulation library"
        >
          <img src="./brand.svg" alt="" width="38" height="38" />
          <span>
            Unified <b>Virtual Lab</b>
          </span>
        </Link>
        <div className="header-actions" role="navigation" aria-label="Main">
          {pathname !== '/student' && (
            <Link
              className="nav-award"
              to="/discoveries"
              title="My discoveries"
              aria-label="My discoveries"
              aria-current={pathname === '/discoveries' ? 'page' : undefined}
            >
              <Award size={19} />
              <span>My discoveries</span>
            </Link>
          )}
          <button
            className="help"
            aria-label="Help"
            title="Help"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <CircleHelp size={19} />
            <span>Help</span>
          </button>
          <Link className="account-link" to="/student">
            <UserRound size={17} />
            {store ? 'My labs' : 'Sign in'}
          </Link>
          <button
            className="leave-session"
            title={store ? 'Sign out' : 'End session'}
            aria-label={store ? 'Sign out' : 'End session'}
            onClick={end}
          >
            <LogOut size={18} />
            <span>{store ? 'Sign out' : 'End session'}</span>
          </button>
        </div>
        <dialog ref={dialog} aria-labelledby="help-title" className="lab-help">
          <form method="dialog">
            <button aria-label="Close">
              <X size={20} />
            </button>
          </form>
          <div className="help-lead">
            <Orbit mood="inspired" />
            <div>
              <small>Orbit’s field guide</small>
              <h2 id="help-title">Using the lab</h2>
            </div>
          </div>
          <div className="help-content">
            {topics.map(({ icon: Icon, title, text }, i) => (
              <details key={title} name="lab-tips" open={i === 0}>
                <summary>
                  <Icon size={19} />
                  {title}
                  <ChevronDown size={18} />
                </summary>
                <p>{text}</p>
              </details>
            ))}
            {import.meta.env.PROD && <OfflineLabs />}
          </div>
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
      return navigator.onLine && !!localStorage.getItem(marker)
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
    document.title = (title ?? 'Loading page') + ' · Unified Virtual Lab'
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
        key={session.id}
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
      <ConnectionNotice />
      <main ref={main} className="wrap" tabIndex={-1} id="content">
        <CoachSession key={session.id}>
          <Routes>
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
        </CoachSession>
      </main>
    </>
  )
}
