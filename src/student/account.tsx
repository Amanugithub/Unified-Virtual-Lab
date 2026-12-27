import {
  ArrowRight,
  ArrowLeft,
  UserRound,
  KeyRound,
  ShieldCheck,
  Trash2,
  Eye,
  EyeOff,
  Check,
  Copy,
  X,
} from 'lucide-react'
import { Dropdown } from '../framework/Dropdown'
import { Orbit } from './Orbit'
import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { problem, request, StudentStore, type Student } from './store'
function CredentialField({
  kind,
  newLabel = false,
}: {
  kind: 'username' | 'current-password' | 'new-password'
  newLabel?: boolean
}) {
  const id = useId()
  const [visible, reveal] = useState(false)
  const [value, setValue] = useState('')
  const username = kind === 'username'
  const min = username ? 3 : 12
  const max = username ? 32 : 128
  const length = value.length
  const rules = [
    {
      label: (username ? 'Username · ' : 'Password · ') + min + '–' + max + ' characters',
      met: length >= min && length <= max,
      invalid: length > max,
    },
    ...(username
      ? [
          {
            label: 'Starts with a letter or number',
            met: /^[a-zA-Z0-9]/.test(value),
            invalid: length > 0,
          },
          {
            label: 'Only A–Z, a–z, 0–9, _ and -',
            met: /^[a-zA-Z0-9_-]+$/.test(value),
            invalid: length > 0,
          },
        ]
      : []),
  ]
  return (
    <div className="credential-field">
      <div className={username ? '' : 'password-wrap'}>
        <label>
          {username ? 'Username' : newLabel ? 'New password' : 'Password'}
          <input
            name={username ? 'username' : 'password'}
            type={username || visible ? 'text' : 'password'}
            autoComplete={kind}
            required
            minLength={min}
            pattern={username ? '[A-Za-z0-9][A-Za-z0-9_\\-]{2,31}' : '.{12,128}'}
            aria-describedby={id}
            onChange={(e) => setValue(e.currentTarget.value)}
          />
        </label>
        {!username && (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => reveal(!visible)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </button>
        )}
      </div>
      <ul className="credential-rules" id={id} aria-live="polite">
        {rules.map(({ label, met, invalid }, i) => (
          <li key={label} data-state={met ? 'met' : invalid ? 'invalid' : 'pending'}>
            <span
              className="rule-mark"
              role="img"
              aria-label={met ? 'Met' : invalid ? 'Invalid' : 'Pending'}
            >
              {met ? <Check aria-hidden /> : invalid ? <X aria-hidden /> : null}
            </span>
            {label}
            {i === 0 && (
              <span aria-hidden className="rule-count">
                {length} / {max}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
function RecoveryCode({ code }: { code: string }) {
  const [label, setLabel] = useState('Copy code')
  return (
    <div className="code-panel">
      <output className="secret">{code}</output>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code)
            setLabel('Copied')
          } catch {
            setLabel('Select the code to copy it manually')
          }
        }}
      >
        {label === 'Copied' ? <Check /> : <Copy />}
        {label}
      </button>
    </div>
  )
}
export function AccountForm({ start }: { start: (s: StudentStore) => void }) {
  const [mode, choose] = useState<'login' | 'register' | 'recover'>('login')
  const [code, setCode] = useState('')
  const [account, setAccount] = useState<Student>()
  const [message, show] = useState('')
  const [field, focusField] = useState<HTMLInputElement | null>(null)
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
        focusField(null)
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
      <Link to="/">
        <ArrowLeft size={16} />
        Simulation library
      </Link>
      <div className="auth-shell">
        <aside className="auth-art">
          <Orbit
            interactive
            lookAt={field}
            mood={
              busy
                ? 'thinking'
                : message
                  ? 'surprised'
                  : code
                    ? 'celebrating'
                    : field
                      ? field.name === 'username'
                        ? 'curious'
                        : 'closed'
                      : 'idle'
            }
          />
          <div>
            <h2>
              Your lab, wherever
              <br />
              you left off.
            </h2>
            <p>Save experiments, compare trials and pick up on another device.</p>
          </div>
        </aside>
        <div className="student-card">
          <div className="account-label">
            {code || mode === 'recover' ? <KeyRound /> : <UserRound />}Student account
          </div>
          <h1>{code ? 'Keep your recovery code' : action}</h1>
          {code ? (
            <p>
              This code replaces any previous one. Save it privately now. Without it we cannot reset
              a forgotten password.
            </p>
          ) : (
            <p>
              {mode === 'recover'
                ? 'Enter your username and the recovery code you saved.'
                : mode === 'register'
                  ? 'Choose a username and password. No email required.'
                  : 'Open your notebook and continue your experiments.'}
            </p>
          )}
          <form
            key={mode + !!code}
            className="student-form"
            onSubmit={submit}
            onFocus={(event) => {
              if (event.target instanceof HTMLInputElement) {
                focusField(event.target)
                show('')
              }
            }}
            onBlur={() => focusField(null)}
            onInput={() => show('')}
          >
            {code ? (
              <RecoveryCode code={code} />
            ) : (
              <div className="credential-fields">
                <CredentialField kind="username" />
                {mode === 'recover' && (
                  <label>
                    Recovery code
                    <input name="code" autoComplete="off" required />
                  </label>
                )}
                <CredentialField
                  kind={mode === 'login' ? 'current-password' : 'new-password'}
                  newLabel={mode === 'recover'}
                />
              </div>
            )}
            {message && <p role="alert">{message}</p>}
            <button disabled={busy} className="primary">
              {busy
                ? code
                  ? 'Opening your labs…'
                  : mode === 'register'
                    ? 'Creating your account…'
                    : mode === 'recover'
                      ? 'Checking your recovery code…'
                      : 'Signing you in…'
                : code
                  ? 'I saved the code'
                  : action}
              <ArrowRight size={18} />
            </button>
          </form>
          {!code && (
            <div className="auth-options">
              {(['login', 'register', 'recover'] as const)
                .filter((m) => m !== mode)
                .map((m) => (
                  <button
                    key={m}
                    disabled={busy}
                    onClick={() => {
                      focusField(null)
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
          {!code && (
            <small className="guest-hint">
              Signing in ends your guest session. Download any guest reports first. Guest stars stay
              on this device.
            </small>
          )}
        </div>
      </div>
    </section>
  )
}

export function Settings({ store, exit }: { store: StudentStore; exit: () => void }) {
  const [message, show] = useState('')
  const [code, save] = useState('')
  const s = store.student
  const [grade, setGrade] = useState(String(s.grade ?? 0))
  if (code)
    return (
      <div className="student-card">
        <h2>Save your new recovery code</h2>
        <RecoveryCode code={code} />
        <p>All devices have been signed out.</p>
        <button className="primary" onClick={exit}>
          I saved the code
        </button>
      </div>
    )
  return (
    <section className="student-grid account-settings">
      <div className="student-card">
        <h2>
          <UserRound />
          Profile
        </h2>
        <p>@{s.username}</p>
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
          <div className="grade-field">
            Recommended grade
            <input type="hidden" name="grade" value={grade} />
            <Dropdown
              label="Recommended grade"
              options={['0', '11', '12'].map((value) => ({
                value,
                label: value === '0' ? 'Both grades' : 'Grade ' + value,
              }))}
              value={grade}
              onChange={setGrade}
            />
          </div>
          <button className="primary">Save profile</button>
        </form>
      </div>
      <div className="student-card">
        <h2>
          <ShieldCheck />
          Account security
        </h2>
        <p>Changing your password replaces your recovery code and signs you out on all devices.</p>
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
            <CredentialField kind="new-password" newLabel />
            <button>Change password and replace recovery code</button>
          </form>
        </details>
        <details className="student-box">
          <summary>
            <Trash2 />
            Delete account
          </summary>
          <p>This permanently removes your experiments, notebook and progress.</p>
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
      </div>
      <p role="status">{message}</p>
    </section>
  )
}
