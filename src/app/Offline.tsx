import { catalogue } from '../simulations/catalogue'
import { ChevronDown, CloudDownload } from 'lucide-react'
import { useEffect, useState } from 'react'

const scope = new URL('./', document.baseURI).href
const worker = new URL('sw.js', scope).href

async function registration() {
  const entry = await navigator.serviceWorker.getRegistration(scope)
  if (entry && entry.scope === scope) {
    if ((entry.active ?? entry.waiting ?? entry.installing)?.scriptURL !== worker)
      throw Error('Scope in use')
    return entry
  }
}

async function download() {
  const entry = await navigator.serviceWorker.register(worker, { scope })
  if (entry.active?.state === 'activated') return
  const candidate = entry.installing ?? entry.waiting ?? entry.active
  if (!candidate) throw Error('Installation failed')
  await new Promise<void>((resolve, reject) => {
    function changed() {
      if (candidate!.state === 'activated') resolve()
      else if (candidate!.state === 'redundant') reject(Error('Incomplete download'))
      else return
      candidate!.removeEventListener('statechange', changed)
    }
    candidate.addEventListener('statechange', changed)
    changed()
  })
}

export function OfflineLabs() {
  const [state, set] = useState<
    'checking' | 'available' | 'saving' | 'saved' | 'removing' | 'unsupported'
  >('checking')
  const [error, report] = useState('')
  useEffect(() => {
    let active = true
    registration()
      .then((entry) => {
        if (active) set(entry?.active ? 'saved' : 'available')
      })
      .catch(() => {
        if (active) set('unsupported')
      })
    return () => {
      active = false
    }
  }, [])
  const saved = state === 'saved'
  async function change() {
    report('')
    set(saved ? 'removing' : 'saving')
    try {
      if (saved) {
        const entry = await registration()
        await entry?.unregister()
        for (const key of await caches.keys())
          if (key.startsWith('uvl-labs-' + scope + '-')) await caches.delete(key)
      } else await download()
      set(saved ? 'available' : 'saved')
    } catch {
      set(saved ? 'saved' : 'available')
      report(
        saved
          ? 'Couldn’t remove the files. Try again.'
          : 'Download interrupted. Check your connection and browser storage, then try again.',
      )
    }
  }
  return (
    <details name="lab-tips">
      <summary>
        <CloudDownload size={19} />
        Offline labs
        <ChevronDown size={18} />
      </summary>
      <p>
        Download all {catalogue.length} labs for this browser. Only public files are stored. Sign in
        and sync online. Reloading clears guest work.
      </p>
      <div className="offline-actions">
        <span role="status">
          {error ||
            {
              checking: 'Checking browser…',
              saving: 'Downloading labs…',
              saved: 'Ready offline',
              removing: 'Removing files…',
              available: '',
              unsupported: 'Offline storage is unavailable in this browser.',
            }[state]}
        </span>
        {state !== 'unsupported' && (
          <button className="primary" disabled={!saved && state !== 'available'} onClick={change}>
            {saved || state === 'removing' ? 'Remove download' : 'Download labs'}
          </button>
        )}
      </div>
    </details>
  )
}

export function ConnectionNotice() {
  const [online, set] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => set(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])
  // Some browsers restore navigator.onLine after an offline reload without firing online.
  useEffect(() => {
    if (online) return
    const timer = window.setInterval(() => set(navigator.onLine), 2000)
    return () => window.clearInterval(timer)
  }, [online])
  return online ? null : (
    <p className="connection-note" role="status">
      You’re offline. Account access and sync need a connection.
    </p>
  )
}
