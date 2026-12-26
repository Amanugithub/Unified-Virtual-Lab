import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { problem, request, StudentStore, type Student } from './store'
export function AccountForm({ start }: { start: (s: StudentStore) => void }) {
  const [mode, choose] = useState<'login' | 'register' | 'recover'>('login')
  const [code, setCode] = useState('')
  const [account, setAccount] = useState<Student>()
  const [message, show] = useState('')
  const [busy, wait] = useState(false)
  const action =
    mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Reset password'
  async function open(student: Student) {
    const store = new StudentStore(student)
    await store.load()
    start(store)
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    wait(true)
    show('')
    try {
      if (code) {
        if (account) await open(account)
        else {
          choose('login')
          setCode('')
        }
        return
      }
      const data = Object.fromEntries(new FormData(e.currentTarget))
      const result = await request<{ student: Student; recoveryCode?: string }>(
        'auth/' + mode,
        'POST',
        data,
      )
      if (result.recoveryCode) {
        setAccount(result.student)
        setCode(result.recoveryCode)
      } else await open(result.student)
    } catch (err) {
      show(problem(err))
    } finally {
      wait(false)
    }
  }
  return (
    <section className="student-page auth-page">
      <Link to="/">← Simulation library</Link>
      <div className="student-card">
        <h1>{code ? 'Keep your recovery code' : action}</h1>
        {code ? (
          <p>
            This code replaces any previous one. Save it privately now. Without it we cannot reset a
            forgotten password.
          </p>
        ) : (
          <p>
            Save your experiments, pick up on another device and track your learning. Signing in
            closes this guest session. Download any guest reports first. Your guest stars stay on
            this device.
          </p>
        )}
        <form key={mode + !!code} className="student-form" onSubmit={submit}>
          {code ? (
            <output className="secret">{code}</output>
          ) : (
            <>
              <label>
                Username
                <input
                  name="username"
                  required
                  pattern="[a-zA-Z0-9][a-zA-Z0-9_\-]{2,31}"
                  autoComplete="username"
                  maxLength={32}
                />
              </label>
              <small>
                3–32 characters. Start with a letter or digit. Underscores and hyphens are allowed.
              </small>
              {mode === 'recover' && (
                <label>
                  Recovery code
                  <input name="code" autoComplete="off" required />
                </label>
              )}
              <label>
                {mode === 'recover' ? 'New password' : 'Password'}
                <input
                  name="password"
                  type="password"
                  minLength={12}
                  maxLength={128}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
              </label>
              <small>Use at least 12 characters. No email required.</small>
            </>
          )}
          {message && <p role="alert">{message}</p>}
          <button disabled={busy} className="primary">
            {code ? 'I saved the code' : action}
          </button>
        </form>
        {!code && (
          <div className="presets">
            {(['login', 'register', 'recover'] as const)
              .filter((m) => m !== mode)
              .map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    choose(m)
                    show('')
                  }}
                >
                  {m === 'login'
                    ? 'Sign in'
                    : m === 'register'
                      ? 'Create account'
                      : 'Forgot password?'}
                </button>
              ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function Settings({ store, exit }: { store: StudentStore; exit: () => void }) {
  const [message, show] = useState('')
  const [code, save] = useState('')
  const s = store.student
  if (code)
    return (
      <div className="student-card">
        <h2>Save your new recovery code</h2>
        <output className="secret">{code}</output>
        <p>All devices have been signed out.</p>
        <button className="primary" onClick={exit}>
          I saved the code
        </button>
      </div>
    )
  return (
    <section className="student-card">
      <h2>Profile · @{s.username}</h2>
      <form
        className="student-form"
        onSubmit={async (e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          try {
            store.student = await store.call<Student>('account', 'PATCH', {
              name: data.get('name'),
              grade: Number(data.get('grade')) || null,
            })
            store.notify()
            show('Profile saved.')
          } catch (e) {
            show(problem(e))
          }
        }}
      >
        <label>
          Display name
          <input required name="name" maxLength={60} defaultValue={s.name} />
        </label>
        <label>
          Recommended grade
          <select name="grade" defaultValue={s.grade ?? ''}>
            <option value="">Both grades</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
        </label>
        <button className="primary">Save profile</button>
      </form>
      <details className="student-box">
        <summary>Password and recovery</summary>
        <form
          className="student-form"
          onSubmit={async (e) => {
            e.preventDefault()
            const data = Object.fromEntries(new FormData(e.currentTarget))
            await store.flush()
            if (store.dirty) {
              show('Sync your changes first.')
              return
            }
            try {
              const r = await store.call<{ recoveryCode: string }>(
                'account/credentials',
                'POST',
                data,
              )
              save(r.recoveryCode)
            } catch (e) {
              show(problem(e))
            }
          }}
        >
          <label>
            Current password
            <input name="current" type="password" required autoComplete="current-password" />
          </label>
          <label>
            New password
            <input
              name="password"
              type="password"
              minLength={12}
              required
              autoComplete="new-password"
            />
          </label>
          <button>Change password and replace recovery code</button>
        </form>
      </details>
      <details className="student-box">
        <summary>Delete account</summary>
        <form
          className="student-form"
          onSubmit={async (e) => {
            e.preventDefault()
            const data = Object.fromEntries(new FormData(e.currentTarget))
            if (!window.confirm('Permanently delete your account, notebook and progress?')) return
            try {
              await store.call('account', 'DELETE', data)
              await store.forget()
              exit()
            } catch (e) {
              show(problem(e))
            }
          }}
        >
          <label>
            Confirm password
            <input type="password" name="password" required autoComplete="current-password" />
          </label>
          <button>Delete account permanently</button>
        </form>
      </details>
      <p role="status">{message}</p>
    </section>
  )
}
