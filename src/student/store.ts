import { createContext, useContext, useSyncExternalStore } from 'react'
import { openDB } from 'idb'
import type { Session, Sessions } from '../framework/contracts'

export type Student = { id: string; username: string; name: string; grade: number | null }
export type Entry = {
  title: string
  hypothesis: string
  notes: string
  session: Session
  pair: number[]
}
type Kind = 'star' | 'lab' | 'notebook'
export type Change = {
  kind: Kind
  lab: string
  key: string
  data: Session | Entry | true | null
  revision: number
  mutation: string
}
type Item = Change & { updatedAt: string }
type Draft = Change & { owner: string }
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly current?: Item,
  ) {
    super(message)
  }
}
export async function request<T>(
  path: string,
  method = 'GET',
  body?: unknown,
  student?: string,
): Promise<T> {
  const response = await fetch('/api/' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-UVL': '1',
      ...(student ? { 'X-Student': student } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })
  if (!response.headers.get('content-type')?.includes('application/json'))
    throw new Error('We couldn’t reach My labs. Check your connection and try again.')
  const result = await response.json()
  if (!response.ok)
    throw new ApiError(
      response.status === 429
        ? 'Give My labs a moment, then try again.'
        : (result.message ?? 'That didn’t go through. Try again.'),
      response.status,
      result.current,
    )
  return result
}
export const problem = (e: unknown) =>
  e instanceof ApiError
    ? e.message
    : 'We couldn’t reach My labs. Check your connection and try again.'
const drafts = () =>
  openDB('uvl-drafts-v1', 1, {
    upgrade(db) {
      db.createObjectStore('updates', { keyPath: 'mutation' }).createIndex('student', 'owner')
    },
  })
const itemKey = (c: Change) => c.kind + '/' + c.key
export class StudentStore {
  readonly labs: Sessions = new Map()
  private items = new Map<string, Item>()
  private pending = new Map<string, Change>()
  readonly conflicts = new Map<string, Item>()
  readonly rejected = new Map<string, { change: Change; message: string }>()
  localVersion(id: string) {
    return this.pending.get(id)
  }
  async discard(id: string) {
    const failed = this.rejected.get(id)
    if (!failed) return
    const items = await this.call<Item[]>('library')
    if (this.pending.get(id) !== failed.change) return
    this.rejected.delete(id)
    this.pending.delete(id)
    this.persist(undefined, failed.change)
    const cloud = items.find((i) => itemKey(i) === id)
    if (cloud) this.show(cloud)
    else {
      this.items.delete(id)
      if (failed.change.kind === 'lab') this.labs.delete(failed.change.lab)
    }
    this.notify()
    await this.flush()
  }
  private listeners = new Set<() => void>()
  private version = 0
  private timer?: number
  private sending?: Promise<void>
  private writing = Promise.resolve()
  private syncedBrowser = true
  private stopped = false
  status = 'Saved'
  constructor(public student: Student) {}
  subscribe = (notify: () => void) => {
    this.listeners.add(notify)
    return () => {
      this.listeners.delete(notify)
    }
  }
  snapshot = () => this.version
  notify() {
    this.version++
    this.listeners.forEach((f) => f())
  }
  call<T>(path: string, method = 'GET', body?: unknown) {
    return request<T>(path, method, body, this.student.id)
  }
  get favorites() {
    return [...this.items.values()].filter((i) => i.kind === 'star' && i.data).map((i) => i.lab)
  }
  get entries() {
    return [...this.items.values()]
      .filter((i) => i.kind === 'notebook' && i.data)
      .map((i) => ({ ...i, data: i.data as Entry }))
      .reverse()
  }
  get dirty() {
    return this.pending.size > 0
  }
  private show(item: Item) {
    const id = itemKey(item)
    this.items.delete(id)
    this.items.set(id, item)
    if (item.kind === 'lab') {
      this.labs.delete(item.lab)
      if (item.data) this.labs.set(item.lab, item.data as Session)
    }
  }
  async load() {
    const before = this.version
    await this.writing
    const items = await this.call<Item[]>('library')
    let local: Draft[] = []
    try {
      const db = await drafts()
      local = await db.getAllFromIndex('updates', 'student', this.student.id)
      db.close()
    } catch {
      this.syncedBrowser = false
    }
    if (this.stopped || before !== this.version) return
    this.items.clear()
    this.labs.clear()
    items.forEach((i) => this.show(i))
    for (const draft of local) {
      const { owner, ...update } = draft
      const key = itemKey(update)
      if (owner !== this.student.id) continue
      if (this.items.get(key)?.mutation === update.mutation) {
        this.persist(undefined, update)
        continue
      }
      this.pending.set(key, update)
      this.show({ ...update, updatedAt: new Date().toISOString() })
    }
    if (this.dirty) await this.flush()
    this.notify()
  }
  // Replace a local draft atomically. Never store passwords or cookie values here.
  private persist(update?: Change, remove?: Change) {
    this.writing = this.writing
      .then(async () => {
        const db = await drafts()
        const tx = db.transaction('updates', 'readwrite')
        if (remove) await tx.store.delete(remove.mutation)
        if (update) await tx.store.put({ ...update, owner: this.student.id })
        await tx.done
        db.close()
      })
      .catch(() => {
        this.syncedBrowser = false
      })
  }
  private queue(kind: Kind, lab: string, key: string, data: Change['data'], base?: number) {
    if (this.stopped) return
    const id = kind + '/' + key
    const current = this.items.get(id)
    if (base === undefined && current?.data === data) return
    this.rejected.delete(id)
    const update = {
      kind,
      lab,
      key,
      data,
      revision: base ?? current?.revision ?? 0,
      mutation: crypto.randomUUID(),
    }
    this.persist(update, this.pending.get(id))
    this.pending.set(id, update)
    this.show({ ...update, updatedAt: new Date().toISOString() })
    this.status = this.conflicts.size ? 'Choose which version to keep' : 'Saving…'
    this.notify()
    clearTimeout(this.timer)
    this.timer = window.setTimeout(() => void this.flush(), 550)
  }
  saveLab(lab: string, state: Session) {
    this.queue('lab', lab, lab, state)
  }
  toggle = (lab: string) => this.queue('star', lab, lab, this.favorites.includes(lab) ? null : true)
  saveNote(lab: string, note: Entry | null, key: string = crypto.randomUUID()) {
    this.queue('notebook', lab, key, note)
  }
  resolve(id: string, local: boolean) {
    const remote = this.conflicts.get(id),
      draft = this.pending.get(id)
    if (!remote || !draft) return
    this.conflicts.delete(id)
    if (local) this.queue(draft.kind, draft.lab, draft.key, draft.data, remote.revision)
    else {
      this.show(remote)
      this.pending.delete(id)
      this.persist(undefined, draft)
    }
    void this.flush()
    this.notify()
  }
  flush = (): Promise<void> => {
    if (!this.sending)
      this.sending = this.send().finally(() => {
        this.sending = undefined
      })
    return this.sending
  }
  private async send() {
    try {
      while (!this.stopped) {
        const next = [...this.pending].find(
          ([id]) => !this.conflicts.has(id) && !this.rejected.has(id),
        )
        if (!next) break
        const [key, change] = next
        await this.writing
        try {
          const saved = await this.call<Item>('library/sync', 'POST', change)
          const latest = this.pending.get(key)
          if (latest === change) {
            this.pending.delete(key)
            this.persist(undefined, change)
            this.items.set(key, { ...saved, data: change.data })
          } else if (latest) {
            latest.revision = saved.revision
            this.persist(latest)
          }
        } catch (e) {
          if (e instanceof ApiError && e.status === 409 && e.current) {
            this.conflicts.set(key, e.current)
            continue
          }
          if (e instanceof ApiError && [400, 413, 404].includes(e.status)) {
            if (this.pending.get(key) === change)
              this.rejected.set(key, { change, message: e.message })
            continue
          }
          throw e
        }
      }
      await this.writing
      this.status = this.conflicts.size
        ? 'Choose which version to keep'
        : this.rejected.size
          ? 'Review unsaved changes'
          : this.pending.size
            ? 'Saving…'
            : 'Saved'
    } catch (e) {
      this.status =
        e instanceof ApiError
          ? e.message
          : this.syncedBrowser
            ? 'Offline · changes queued until you reconnect'
            : 'Unsaved · keep this tab open and reconnect to sync'
    }
    this.notify()
  }
  async forget() {
    this.stop()
    await this.sending
    await this.writing
    try {
      const db = await drafts()
      const tx = db.transaction('updates', 'readwrite')
      for (const key of await tx.store.index('student').getAllKeys(this.student.id))
        await tx.store.delete(key)
      await tx.done
      db.close()
    } catch {
      /* Browser storage may be unavailable. */
    }
  }
  stop() {
    this.stopped = true
    clearTimeout(this.timer)
  }
}
export const StudentContext = createContext<StudentStore | null>(null)
const ignore = () => () => {}
const zero = () => 0
export function useStudent() {
  const store = useContext(StudentContext)
  useSyncExternalStore(store?.subscribe ?? ignore, store?.snapshot ?? zero)
  return store
}
